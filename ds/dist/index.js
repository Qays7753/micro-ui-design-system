import { jsx as t, jsxs as u, Fragment as Y } from "react/jsx-runtime";
import { useMemo as Ae, useContext as at, createContext as Pt, useState as N, useRef as L, useCallback as ee, useEffect as _, useReducer as Xt, useId as Fe, useLayoutEffect as Ke, Children as Kt } from "react";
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
function je(e) {
  let n = fe;
  for (const a of e.split("."))
    n = n[a];
  return n;
}
const Jt = {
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
}, en = {
  reports: { zero: "لا بلاغات", one: "بلاغ", two: "بلاغان", few: "بلاغات", many: "بلاغ" }
}, tn = {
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
}, nn = { ...tn, ...Jt };
let Re = {};
function cs(e) {
  Re = { ...e };
}
function ms() {
  Re = {};
}
function us(e) {
  return Re[e];
}
function o(e, n) {
  let a = Re[e] ?? nn[e].text;
  if (n)
    for (const [r, i] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(i));
  return a;
}
const Bt = {
  movements: { zero: "لا حركات", one: "حركة واحدة", two: "حركتين", few: "حركات", many: "حركة" },
  orders: { zero: "لا طلبات", one: "طلب واحد", two: "طلتان", few: "طلبات", many: "طلب" },
  quotes: { zero: "لا عروض", one: "عرض واحد", two: "عرضان", few: "عروض", many: "عرض" },
  results: { zero: "لا نتائج", one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" },
  unread: { zero: "لا شيء غير مقروء", one: "غير مقروء واحد", two: "غير مقروءان", few: "غير مقروءة", many: "غير مقروءة" },
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: "لا عناصر", one: "عنصر واحد", two: "عنصران", few: "عناصر", many: "عنصر" }
};
function R() {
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
const an = new Intl.PluralRules("ar");
function rt(e, n) {
  switch (an.select(e)) {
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
const rn = "ص", sn = "م";
function ct(e) {
  return `${e < 10 ? "0" : ""}${e}`;
}
function on(e) {
  return e instanceof Date ? { h: e.getHours(), m: e.getMinutes() } : e;
}
function dn(e) {
  const { h: n, m: a } = on(e), r = n < 12 ? rn : sn, i = n % 12 === 0 ? 12 : n % 12;
  return `${ct(i)}:${ct(a)} ${r}`;
}
const Ye = "−", ln = "+", Se = 3;
function cn(e) {
  const n = String(e).trim(), a = n.startsWith("-"), r = a ? n.slice(1) : n, [i = "0", s = ""] = r.split("."), l = i.replace(/[^0-9]/g, "") || "0", d = (s + "000").slice(0, Se), m = BigInt(l) * 10n ** BigInt(Se) + BigInt(d || "0");
  return { negative: a, fils: m };
}
function mn(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function un(e) {
  const n = 10n ** BigInt(Se), a = e / n, r = e % n;
  return {
    int: mn(a.toString()),
    frac: r === 0n ? "" : `.${r.toString().padStart(Se, "0")}`
  };
}
function _e(e, n) {
  const a = 10n ** BigInt(Se), r = e / a, i = e % a;
  let s = `${r.toString()} ${n.dinar}`;
  return i !== 0n && (s += ` ${n.and}${i.toString()} ${n.fils}`), s;
}
function Q(e, n) {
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
  const { negative: i, fils: s } = cn(e), l = un(s), d = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", m = d ? "" : n.flow === "in" ? ln : n.flow === "out" ? Ye : n.flow === "transfer" ? "" : i ? Ye : "", c = `${m}${l.int}${l.frac}`, h = d ? `${d} ${c} ${a.unit}` : `${c} ${a.unit}`;
  let p;
  return d ? p = `${d} ${_e(s, a)}` : m === Ye ? p = `${a.minus} ${_e(s, a)}` : p = _e(s, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: m,
    int: l.int,
    frac: l.frac,
    unit: a.unit,
    debtWord: d,
    display: h,
    aria: p
  };
}
const jt = Pt({ hidden: !1 });
function hs({ children: e, hidden: n = !1 }) {
  const a = Ae(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ t(jt.Provider, { value: a, children: e });
}
function de() {
  const { hidden: e } = at(jt);
  return { hidden: e, visible: !e };
}
const hn = 500, pn = je("motion.press-cancel-px");
function H(e = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = e, [i, s] = N(!1), l = L(null), d = L(null), m = L(!1), c = ee(() => {
    d.current !== null && (clearTimeout(d.current), d.current = null);
  }, []), h = ee(() => {
    c(), l.current = null, m.current = !1, s(!1);
  }, [c]), p = ee(
    (g) => {
      if (!r && !(g.pointerType === "mouse" && g.button !== 0)) {
        if (typeof g.currentTarget.setPointerCapture == "function")
          try {
            g.currentTarget.setPointerCapture(g.pointerId);
          } catch {
          }
        l.current = { x: g.clientX, y: g.clientY }, m.current = !1, s(!0), a && (d.current = setTimeout(() => {
          m.current = !0, a();
        }, hn));
      }
    },
    [r, a]
  ), b = ee(
    (g) => {
      if (!i || l.current === null) return;
      const k = g.clientX - l.current.x, v = g.clientY - l.current.y;
      Math.hypot(k, v) > pn && h();
    },
    [i, h]
  ), f = ee(
    (g) => {
      if (!i) return;
      const k = m.current;
      h(), !k && !r && n?.();
    },
    [i, r, n, h]
  );
  return {
    isPressed: i,
    pressProps: {
      onPointerDown: p,
      onPointerMove: b,
      onPointerUp: f,
      onPointerCancel: h
    }
  };
}
const fn = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : Mt(window.visualViewport);
function Mt(e) {
  const n = e.height, a = e.offsetTop, r = Math.max(0, window.innerHeight - n - a);
  return { height: n, offsetTop: a, scale: e.scale, keyboardHeight: r };
}
function bn() {
  const [e, n] = N(fn);
  return _(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => n(Mt(a));
    return r(), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), e;
}
function Ht(e) {
  const [n, a] = N(!1);
  return _(() => {
    if (!e) return;
    const r = window.setTimeout(() => a(!0), fe.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [e]), e && n;
}
function gn(e) {
  return 1 - Math.pow(1 - e, 3);
}
function kn() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ps(e, n, a) {
  const [r, i] = N(() => a ? e : n), s = L(0), l = kn();
  return _(() => {
    if (l || !a || e === n) {
      const p = requestAnimationFrame(() => i(n));
      return () => cancelAnimationFrame(p);
    }
    const m = performance.now(), c = fe.motion.count.ms, h = (p) => {
      const b = Math.min(1, (p - m) / c);
      i(e + (n - e) * gn(b)), b < 1 && (s.current = requestAnimationFrame(h));
    };
    return s.current = requestAnimationFrame(h), () => cancelAnimationFrame(s.current);
  }, [a, e, n, l]), _(() => () => cancelAnimationFrame(s.current), []), a && !l && e !== n && r !== n ? r : n;
}
const it = Pt({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function vn(e, n) {
  switch (n.type) {
    case "register":
      return e.includes(n.id) ? e : [...e, n.id];
    case "unregister":
      return e.includes(n.id) ? e.filter((a) => a !== n.id) : e;
    default:
      return e;
  }
}
function fs({ children: e }) {
  const [n, a] = Xt(vn, []), r = ee((l) => a({ type: "register", id: l }), []), i = ee((l) => a({ type: "unregister", id: l }), []), s = Ae(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: i }),
    [n, r, i]
  );
  return /* @__PURE__ */ t(it.Provider, { value: s, children: e });
}
function bs() {
  const { sheetIds: e, registerSheet: n, unregisterSheet: a } = at(it), r = Fe();
  Ke(() => (n(r), () => a(r)), [r, n, a]);
  const i = e.indexOf(r) + 1 || e.length + 1, s = Math.min(i, 2), l = i === e.length;
  return {
    level: s,
    overLimit: i > 2,
    sheetZ: s === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: s === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: l
  };
}
function gs() {
  const { sheetIds: e } = at(it);
  return e.length;
}
const xn = /* @__PURE__ */ u("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ t("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ t("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function yn({ size: e = 28, className: n, ...a }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: xn
    }
  );
}
const wn = {
  regular: /* @__PURE__ */ t("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
};
function ks({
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
      children: wn[n]
    }
  );
}
const Nn = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
};
function vs({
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
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function xs({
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
const Sn = {
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function Pn({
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
      children: Sn[n]
    }
  );
}
const Bn = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
};
function ys({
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
      children: Bn[n]
    }
  );
}
const jn = {
  regular: /* @__PURE__ */ t("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: jn[n]
    }
  );
}
const Hn = {
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function Cn({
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
      children: Hn[n]
    }
  );
}
const Tn = {
  regular: /* @__PURE__ */ t("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function $n({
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
  regular: /* @__PURE__ */ t("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function In({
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
      children: Zn[n]
    }
  );
}
const Vn = {
  bold: /* @__PURE__ */ t("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function Ee({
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
      children: Vn[n]
    }
  );
}
const Ln = {
  bold: /* @__PURE__ */ t("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" })
};
function Ct({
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
const Dn = {
  regular: /* @__PURE__ */ t("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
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
      children: Dn[n]
    }
  );
}
const Fn = {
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
      children: Fn[n]
    }
  );
}
const Rn = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function En({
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
      children: Rn[n]
    }
  );
}
const On = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Me({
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
      children: On[n]
    }
  );
}
const zn = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function qn({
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
      children: zn[n]
    }
  );
}
const Yn = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function ws({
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
const _n = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function Ns({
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
      children: _n[n]
    }
  );
}
const Un = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function $t({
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
const Wn = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function Gn({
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
      children: Wn[n]
    }
  );
}
const Qn = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function st({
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
      children: Qn[n]
    }
  );
}
const Xn = {
  bold: /* @__PURE__ */ t("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function Kn({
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
      children: Xn[n]
    }
  );
}
const Jn = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function ea({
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
      children: Jn[n]
    }
  );
}
const ta = {
  regular: /* @__PURE__ */ t("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function ra({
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
      children: aa[n]
    }
  );
}
const ia = {
  regular: /* @__PURE__ */ t("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function sa({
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
      children: ia[n]
    }
  );
}
const oa = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function da({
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
      children: oa[n]
    }
  );
}
const la = {
  regular: /* @__PURE__ */ t("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function Zt({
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
const ca = {
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function ma({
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
      children: ca[n]
    }
  );
}
const ua = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function ha({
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
      children: ua[n]
    }
  );
}
const pa = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function It({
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
      children: pa[n]
    }
  );
}
const fa = {
  regular: /* @__PURE__ */ t("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: fa[n]
    }
  );
}
const ga = {
  regular: /* @__PURE__ */ t("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function ka({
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
const va = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function wa({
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
      children: ya[n]
    }
  );
}
const Na = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function As({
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
const Aa = {
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function Ss({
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
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function Pa({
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
const Ba = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function Ps({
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
      children: Ba[n]
    }
  );
}
const ja = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Bs({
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
      children: ja[n]
    }
  );
}
const Ma = {
  regular: /* @__PURE__ */ t("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function js({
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
      children: Ma[n]
    }
  );
}
const Ha = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function Ms({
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
      children: Ha[n]
    }
  );
}
const Ca = {
  regular: /* @__PURE__ */ t("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" })
};
function Hs({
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
      children: Ca[n]
    }
  );
}
const Ta = {
  regular: /* @__PURE__ */ t("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
};
function $a({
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
      children: Ta[n]
    }
  );
}
const Za = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" })
};
function Vt({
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
      children: Za[n]
    }
  );
}
const Ia = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function Va({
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
      children: Ia[n]
    }
  );
}
const La = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Lt({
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
      children: La[n]
    }
  );
}
const Da = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function ot({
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
      children: Da[n]
    }
  );
}
const Fa = {
  regular: /* @__PURE__ */ t("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function Dt({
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
      children: Fa[n]
    }
  );
}
const Ra = {
  regular: /* @__PURE__ */ t("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ra[n]
    }
  );
}
const Oa = {
  regular: /* @__PURE__ */ t("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function za({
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
      children: Oa[n]
    }
  );
}
const qa = {
  regular: /* @__PURE__ */ t("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function Cs({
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
      children: qa[n]
    }
  );
}
const Ya = {
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function _a({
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
      children: Ya[n]
    }
  );
}
const Ua = {
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function Wa({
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
      children: Ua[n]
    }
  );
}
const Ga = {
  regular: /* @__PURE__ */ t("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function Qa({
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
      children: Ga[n]
    }
  );
}
const Xa = {
  regular: /* @__PURE__ */ t("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function Ka({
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
      children: Xa[n]
    }
  );
}
const Ja = {
  regular: /* @__PURE__ */ t("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function er({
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
      children: Ja[n]
    }
  );
}
const tr = {
  regular: /* @__PURE__ */ t("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
};
function Ts({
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
      children: tr[n]
    }
  );
}
const nr = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function $s({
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
  regular: /* @__PURE__ */ t("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
};
function Zs({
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
      children: ar[n]
    }
  );
}
const rr = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function ir({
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
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function or({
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
const dr = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function Is({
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
      children: dr[n]
    }
  );
}
const lr = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function Vs({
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
      children: lr[n]
    }
  );
}
const cr = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function Ls({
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
      children: cr[n]
    }
  );
}
const mr = {
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function Ds({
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
      children: mr[n]
    }
  );
}
const ur = {
  bold: /* @__PURE__ */ t("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function Fs({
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
      children: ur[n]
    }
  );
}
const Rs = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send"];
function te({
  value: e,
  flow: n,
  debt: a,
  size: r = "md",
  state: i = "idle",
  disabled: s = !1,
  className: l,
  id: d,
  style: m,
  ref: c,
  ...h
}) {
  const { hidden: p } = de(), b = p && e !== null && e !== void 0, f = Q(e, { flow: n, debt: a, hidden: b, texts: R() }), g = ["mds-money", `mds-money--${r}`, r === "lg" ? "mds-number-lg" : "", s ? "mds-money--disabled" : "", l].filter(Boolean).join(" ");
  return i === "loading" ? /* @__PURE__ */ t("span", { ref: c, id: d, style: m, className: g, "aria-busy": "true", ...h, children: /* @__PURE__ */ t("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) }) : /* @__PURE__ */ u("span", { ref: c, id: d, style: m, className: g, ...h, children: [
    /* @__PURE__ */ u("span", { className: "mds-money-visual", "aria-hidden": "true", children: [
      f.debtWord ? /* @__PURE__ */ t("span", { className: "mds-money-debt", children: f.debtWord }) : null,
      f.missing ? /* @__PURE__ */ t("span", { className: "mds-money-missing", children: R().missingGlyph }) : /* @__PURE__ */ u(Y, { children: [
        /* @__PURE__ */ t("bdi", { className: "mds-money-value", dir: "ltr", children: f.hidden ? R().hiddenGlyph : /* @__PURE__ */ u(Y, { children: [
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
const Es = [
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
function hr({
  onChange: e,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const { hidden: m, visible: c } = de(), h = m ? $n : Cn, p = o(m ? "button.showAmounts" : "button.hideAmounts"), b = [
    "mds-amount-visibility-toggle",
    a === "large" ? "mds-amount-visibility-toggle--large" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: l,
      id: i,
      style: s,
      ...d,
      type: "button",
      className: b,
      "aria-label": p,
      disabled: n,
      onClick: () => e?.(!c),
      children: /* @__PURE__ */ t(h, { size: 24 })
    }
  );
}
const Os = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function zs({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: l,
  id: d,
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
    i ? "mds-checkbox--disabled" : "",
    s === "error" ? "mds-checkbox--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("label", { ref: c, id: d, style: m, className: b, ...p, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: i,
        onChange: (f) => r?.(f.target.checked),
        "aria-label": h,
        "aria-invalid": s === "error" || void 0
      }
    ),
    /* @__PURE__ */ t("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ t(be, { size: 14 }) }),
    /* @__PURE__ */ u("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-checkbox-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    s === "error" ? /* @__PURE__ */ t("span", { className: "mds-checkbox-error mds-type-caption", children: o("checkbox.tickThis") }) : null
  ] });
}
const qs = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function Ys({
  label: e,
  items: n,
  value: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: l,
  id: d,
  style: m,
  ref: c,
  ...h
}) {
  const p = Fe(), b = [
    "mds-radio",
    i ? "mds-radio--disabled" : "",
    s === "error" ? "mds-radio--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: c, id: d, style: m, className: b, ...h, children: [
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
            disabled: i || f.disabled,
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
    s === "error" ? /* @__PURE__ */ t("span", { className: "mds-radio-error mds-type-caption", children: o("radio.choose").replace("{label}", e) }) : null
  ] });
}
const _s = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function pr({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...c
}) {
  const h = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    i ? "mds-toggle--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("label", { ref: m, id: l, style: d, className: h, ...c, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-toggle-input mds-sr-input",
        role: "switch",
        checked: a,
        disabled: i,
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
const Us = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function fr({
  label: e,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...c
}) {
  const h = a.length > 0, p = [
    "mds-search-field",
    i ? "mds-search-field--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: m, id: l, style: d, className: p, ...c, children: [
    /* @__PURE__ */ t(En, { size: 20 }),
    /* @__PURE__ */ t(
      "input",
      {
        type: "search",
        className: "mds-search-field-input",
        role: "searchbox",
        "aria-label": e,
        placeholder: n,
        value: a,
        disabled: i,
        enterKeyHint: "search",
        onChange: (b) => r?.(b.target.value)
      }
    ),
    h ? /* @__PURE__ */ t(
      br,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function br({ onClear: e }) {
  const { isPressed: n, pressProps: a } = H({ onPress: e });
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": o("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ t(Me, { size: 20 })
    }
  );
}
const Ws = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function He({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: l = !1,
  optional: d = !1,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = Fe(), g = Ae(() => `${f}-error`, [f]), k = [
    "mds-field",
    "mds-text-area",
    s === "error" ? "mds-text-area--error" : "",
    l ? "mds-text-area--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { id: c, style: h, className: k, ...b, children: [
    /* @__PURE__ */ u("label", { className: "mds-text-area-label mds-type-label", htmlFor: c ?? f, children: [
      e,
      d ? /* @__PURE__ */ t("span", { className: "mds-text-area-optional mds-type-caption", children: o("field.optional") }) : null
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
        placeholder: i,
        "aria-multiline": "true",
        "aria-invalid": s === "error" || void 0,
        "aria-describedby": s === "error" ? g : void 0,
        enterKeyHint: "enter",
        onChange: (v) => r?.(v.target.value),
        onInput: (v) => {
          const x = v.currentTarget;
          x.style.height = "auto", x.style.height = `${x.scrollHeight}px`;
        }
      }
    ),
    s === "error" ? /* @__PURE__ */ u("span", { id: g, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ t(qn, { size: 16 }),
      /* @__PURE__ */ t("span", { children: n })
    ] }) : n ? /* @__PURE__ */ t("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ t("span", { children: n }) }) : null
  ] });
}
const Gs = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
], mt = 1632, gr = 1641, kr = 1643;
function vr(e) {
  let n = "", a = !1;
  for (const i of e) {
    const s = i.codePointAt(0);
    if (s >= mt && s <= gr) {
      const l = String(s - mt);
      n = r(n, l);
      continue;
    }
    if (i >= "0" && i <= "9") {
      n = r(n, i);
      continue;
    }
    if ((s === kr || i === "." || i === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function r(i, s) {
    return i.includes(".") && i.length - i.indexOf(".") - 1 >= 3 || i === "0" && s === "0" ? i : i === "0" ? s : i + s;
  }
}
function xr({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  draft: l = !1,
  className: d,
  id: m,
  style: c,
  ref: h,
  useSystemKeyboard: p = !0,
  ...b
}) {
  const [f, g] = N(!1), k = [
    "mds-amount-field",
    i ? "mds-amount-field--disabled" : "",
    s === "error" ? "mds-amount-field--error" : "",
    l ? "mds-amount-field--draft" : "",
    d
  ].filter(Boolean).join(" "), v = f || a === "" ? a : Q(a, { texts: R() }).int + (a.includes(".") ? Q(a, { texts: R() }).frac : "");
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
          disabled: i,
          "aria-label": e,
          "aria-invalid": s === "error" || void 0,
          onFocus: () => g(!0),
          onBlur: () => g(!1),
          "data-long": v.length > 13 ? "true" : void 0,
          onChange: (x) => r?.(vr(x.target.value))
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-amount-field-unit", children: R().unit })
    ] }),
    s === "error" && n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const Qs = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], ae = {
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
function re({ value: e, label: n, style: a, disabled: r, onPress: i }) {
  const { isPressed: s, pressProps: l } = H({ onPress: i, disabled: r }), d = [
    "mds-keypad-key",
    "mds-keypad-key--glyph",
    s ? "mds-keypad-key--pressed" : "",
    r ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: d,
      style: a,
      "aria-label": o(n),
      "aria-disabled": r || void 0,
      disabled: r,
      ...l,
      children: /* @__PURE__ */ t("span", { className: "mds-keypad-key-label mds-number-lg", children: e })
    }
  );
}
function yr({ style: e, disabled: n, onPress: a, onLongPress: r }) {
  const { isPressed: i, pressProps: s } = H({ onPress: a, onLongPress: r, disabled: n }), l = [
    "mds-keypad-key",
    "mds-keypad-key--backspace",
    i ? "mds-keypad-key--pressed" : "",
    n ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: l,
      style: e,
      "aria-label": o("keypad.srBackspace"),
      "aria-disabled": n || void 0,
      disabled: n,
      ...s,
      children: /* @__PURE__ */ t($a, { size: 24 })
    }
  );
}
function Xs({
  value: e = "",
  onChange: n,
  onLongPress: a,
  disabled: r = !1,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const c = e.includes("."), h = c ? (e.split(".")[1] ?? "").length : 0, p = c && h >= 3, b = ["mds-keypad", r ? "mds-keypad--disabled" : "", i].filter(Boolean).join(" "), f = (g) => r || g === "." && c || g !== "." && p;
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      id: s,
      style: l,
      className: b,
      dir: "ltr",
      role: "group",
      "aria-label": o("keypad.srGroup"),
      "data-value": e,
      ...m,
      children: [
        /* @__PURE__ */ t(re, { value: "1", label: ae[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: f("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ t(re, { value: "2", label: ae[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: f("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ t(re, { value: "3", label: ae[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: f("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ t(
          yr,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ t(re, { value: "4", label: ae[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: f("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ t(re, { value: "5", label: ae[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: f("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ t(re, { value: "6", label: ae[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: f("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ t(re, { value: "7", label: ae[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: f("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ t(re, { value: "8", label: ae[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: f("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ t(re, { value: "9", label: ae[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: f("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ t(re, { value: ".", label: ae["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: f("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ t(re, { value: "0", label: ae[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: f("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ t(re, { value: "000", label: ae["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: f("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const Ks = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], ke = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function Js({
  value: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const c = [
    "mds-movement-type",
    r === "error" ? "mds-movement-type--error" : "",
    i
  ].filter(Boolean).join(" "), h = (p, b) => {
    const f = p === void 0 ? -1 : ke.findIndex((g) => g.value === p);
    return ke[(f + b + ke.length) % ke.length] ?? ke[0];
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      id: s,
      style: l,
      className: c,
      role: "radiogroup",
      "aria-label": o("movementType.srGroup"),
      "data-value": e ?? "",
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-segmented", children: ke.map((p) => /* @__PURE__ */ t(
          wr,
          {
            segment: p,
            selected: p.value === e,
            disabled: a,
            onChange: n,
            walk: h
          },
          p.value
        )) }),
        r === "error" ? /* @__PURE__ */ t("span", { className: "mds-movement-type-error mds-type-caption", children: o("movementType.choose") }) : null
      ]
    }
  );
}
function wr({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r,
  walk: i
}) {
  const { isPressed: s, pressProps: l } = H({ onPress: () => r?.(e.value), disabled: a }), d = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    s ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": n,
      "aria-label": o(e.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (m) => {
        const c = m.key === "ArrowLeft" || m.key === "ArrowDown" ? 1 : m.key === "ArrowRight" || m.key === "ArrowUp" ? -1 : 0;
        if (c === 0) return;
        m.preventDefault();
        const h = i(e.value, c);
        r?.(h.value);
        const p = m.currentTarget.parentElement;
        (p ? Array.from(p.querySelectorAll('[role="radio"]')) : [])[ke.findIndex((f) => f.value === h.value)]?.focus();
      },
      ...l,
      children: /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: o(e.word) })
    }
  );
}
const eo = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
], Nr = je("motion.response-max-ms");
function Ar({
  label: e,
  value: n,
  onChange: a,
  min: r = 0,
  max: i,
  step: s = 1,
  disabled: l = !1,
  className: d,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const b = n ?? r, f = l || b <= r, g = l || i !== void 0 && b >= i, [k, v] = N(null), x = k ?? String(b), w = L(null), y = L(() => {
  }), A = L(n), P = ee(() => {
    w.current !== null && (clearInterval(w.current), w.current = null);
  }, []), S = ee(
    (Z) => {
      v(null);
      const C = (A.current ?? r) + Z * s;
      C < r || i !== void 0 && C > i || a?.(C);
    },
    [r, i, s, a]
  );
  _(() => {
    y.current = S, A.current = n;
  });
  const $ = ee((Z) => {
    P(), y.current(Z), w.current = setInterval(() => y.current(Z), Nr);
  }, [P]);
  _(() => P, [P]);
  const B = ["mds-quantity-stepper", l ? "mds-quantity-stepper--disabled" : "", d].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: h,
      id: m,
      style: c,
      className: B,
      dir: "ltr",
      role: "group",
      "aria-label": e,
      "data-value": b,
      ...p,
      children: [
        /* @__PURE__ */ t(
          ut,
          {
            icon: /* @__PURE__ */ t(Va, { size: 20 }),
            name: o("quantity.decrease"),
            disabled: f,
            step: () => S(-1),
            startRepeat: () => $(-1),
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
              const C = Z.currentTarget.value;
              v(C);
              const j = Number.parseInt(C, 10);
              Number.isFinite(j) && j >= r && (i === void 0 || j <= i) && a?.(j);
            },
            onBlur: () => {
              const Z = Number.parseInt(k ?? "", 10), C = Number.isFinite(Z) ? Math.min(Math.max(Z, r), i ?? Number.MAX_SAFE_INTEGER) : b, j = Math.round(C / s) * s, I = Math.min(Math.max(j, r), i ?? Number.MAX_SAFE_INTEGER);
              I !== b && a?.(I), v(null);
            }
          }
        ),
        /* @__PURE__ */ t(
          ut,
          {
            icon: /* @__PURE__ */ t(Vt, { size: 20 }),
            name: o("quantity.increase"),
            disabled: g,
            step: () => S(1),
            startRepeat: () => $(1),
            stopRepeat: P
          }
        )
      ]
    }
  );
}
function ut({
  icon: e,
  name: n,
  disabled: a,
  step: r,
  startRepeat: i,
  stopRepeat: s
}) {
  const { isPressed: l, pressProps: d } = H({
    onPress: r,
    onLongPress: i,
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
        (c.key === " " || c.key === "Enter") && !c.repeat && (c.preventDefault(), i());
      },
      onKeyUp: (c) => {
        (c.key === " " || c.key === "Enter") && s();
      },
      ...d,
      onPointerUp: (c) => {
        s(), d.onPointerUp(c);
      },
      onPointerCancel: (c) => {
        s(), d.onPointerCancel(c);
      },
      children: e
    }
  );
}
const to = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], Sr = {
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
function ue(e) {
  if (!e) return;
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)) && !(r < 1 || r > 12 || a < 1 || a > dt(i, r)))
    return { year: i, month: r, day: a };
}
function dt(e, n) {
  return new Date(Date.UTC(e, n, 0)).getUTCDate();
}
function W(e) {
  return `${Pe(e.day)}/${Pe(e.month)}/${e.year}`;
}
function G(e) {
  return Math.floor(Date.UTC(e.year, e.month - 1, e.day) / 864e5);
}
function ve(e) {
  const n = new Date(e * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function se(e) {
  const n = ue(e);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function Pe(e) {
  return e < 10 ? `0${e}` : String(e);
}
function Pr(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function Ft(e, n) {
  const a = (Pr(e) - n + 7) % 7;
  return ve(G(e) - a);
}
function Rt(e) {
  return { year: e.year, month: e.month, day: 1 };
}
function Br(e) {
  return { year: e.year, month: e.month, day: dt(e.year, e.month) };
}
function Oe(e, n) {
  const a = ue(e.start);
  if (!a) return e;
  if (e.size === "week")
    return { ...e, start: W(Ft(a, n)) };
  if (e.size === "month")
    return { ...e, start: W(Rt(a)) };
  if (e.size === "custom") {
    const r = ue(e.end ?? e.start) ?? a, [i, s] = G(a) <= G(r) ? [a, r] : [r, a];
    return { size: "custom", start: W(i), end: W(s) };
  }
  return { ...e, start: W(a) };
}
function Ie(e) {
  const n = ue(e.start);
  return n ? e.size === "day" ? n : e.size === "week" ? ve(G(n) + 6) : e.size === "month" ? Br(n) : ue(e.end ?? e.start) ?? n : Ce();
}
function ht(e, n, a) {
  const r = Oe(e, n), i = ue(r.start);
  if (!i) return r;
  if (r.size === "month") {
    const s = i.month + a, l = s < 1 ? { year: i.year - 1, month: 12, day: 1 } : s > 12 ? { year: i.year + 1, month: 1, day: 1 } : { year: i.year, month: s, day: 1 };
    return { size: "month", start: W(l) };
  }
  if (r.size === "week")
    return { size: "week", start: W(ve(G(i) + a * 7)) };
  if (r.size === "custom") {
    const s = G(Ie(r)) - G(i) + 1, l = a * s;
    return {
      size: "custom",
      start: W(ve(G(i) + l)),
      end: W(ve(G(Ie(r)) + l))
    };
  }
  return { size: "day", start: W(ve(G(i) + a)) };
}
function jr(e, n, a) {
  return e === "month" ? { size: "month", start: W(Rt(a)) } : e === "week" ? { size: "week", start: W(Ft(a, n)) } : { size: "day", start: W(a) };
}
function Mr(e, n) {
  return se(e.start) === se(n.start) && e.size === n.size;
}
function Ce() {
  const e = /* @__PURE__ */ new Date();
  return { year: e.getFullYear(), month: e.getMonth() + 1, day: e.getDate() };
}
function Ve(e) {
  return o(Sr[e]);
}
function Le(e) {
  return `${e.day} ${Ve(e.month)}`;
}
function Et(e, n, a = Ce()) {
  const r = Oe(e, n), i = ue(r.start);
  if (!i) return { text: "", spoken: "" };
  const s = Ie(r);
  return r.size === "month" ? {
    text: `${Pe(i.month)}/${i.year}`,
    spoken: `${Ve(i.month)} ${i.year}`
  } : r.size === "week" ? {
    text: `${pt(i)} – ${pt(s)}`,
    spoken: `${Le(i)} ${o("period.spokenTo")} ${ft(s, i)}`
  } : r.size === "custom" ? {
    text: `${W(i)} – ${W(s)}`,
    spoken: `${Le(i)} ${o("period.spokenTo")} ${ft(s, i)}`
  } : {
    text: G(i) === G(a) ? o("dateWord.today") : W(i),
    spoken: `${i.day} ${Ve(i.month)} ${i.year}`
  };
}
function pt(e) {
  return `${Pe(e.day)}/${Pe(e.month)}`;
}
function ft(e, n) {
  return e.year !== n.year ? `${Le(e)} ${e.year} ${n.year}` : e.month !== n.month ? `${Le(e)} ${e.year}` : `${e.day} ${Ve(e.month)} ${e.year}`;
}
function J({
  label: e,
  onPress: n,
  onLongPress: a,
  disabled: r = !1,
  density: i = "regular",
  className: s,
  id: l,
  style: d,
  ref: m,
  children: c,
  ...h
}) {
  const { isPressed: p, pressProps: b } = H({ onPress: n, onLongPress: a, disabled: r }), f = [
    "mds-icon-button",
    i === "large" ? "mds-icon-button--large" : "",
    p ? "mds-icon-button--pressed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: m,
      id: l,
      style: d,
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
const no = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
], Je = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], Ot = {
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
function Hr({
  month: e,
  value: n,
  items: a,
  min: r,
  max: i,
  weekStart: s = 0,
  mode: l = "single",
  onChange: d,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = Ce(), g = Ae(() => {
    const S = e.split("/");
    if (S.length === 2) {
      const $ = Number.parseInt(S[1], 10), B = Number.parseInt(S[0], 10);
      if (Number.isFinite($) && Number.isFinite(B) && B >= 1 && B <= 12)
        return { year: $, month: B };
    }
    return { year: f.year, month: f.month };
  }, [e, f.year, f.month]), k = Ae(
    () => Tr(g.year, g.month, s),
    [g.year, g.month, s]
  ), v = l === "single" && typeof n == "string" ? n : void 0, x = l === "range" && n !== void 0 && typeof n != "string" ? n : void 0, w = k.flat().find((S) => S !== null)?.date, y = ["mds-month-grid", `mds-month-grid--${l}`, m].filter(Boolean).join(" "), A = o("month.srGrid", { month: o(Ot[g.month]), year: g.year }), P = (S) => {
    if (l === "single") {
      d?.(S.date);
      return;
    }
    if (l === "range") {
      if (x === void 0 || x.start === void 0 || x.end !== void 0) {
        d?.({ start: S.date });
        return;
      }
      if (se(S.date) <= se(x.start)) {
        d?.({ start: S.date });
        return;
      }
      d?.({ start: x.start, end: S.date });
    }
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: p,
      id: c,
      style: h,
      className: y,
      role: "grid",
      "aria-label": A,
      "data-month": `${String(g.month).padStart(2, "0")}/${g.year}`,
      onKeyDown: l === "view" ? void 0 : (S) => Ir(S),
      ...b,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-month-days", role: "row", children: Je.map((S, $) => /* @__PURE__ */ t("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: o(Je[($ + s) % 7]) }, $)) }),
        k.map((S, $) => /* @__PURE__ */ t("div", { className: "mds-month-week", role: "row", children: S.map((B, Z) => {
          if (!B)
            return /* @__PURE__ */ t("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, Z);
          const C = B.date === w;
          return /* @__PURE__ */ t(
            Cr,
            {
              day: B,
              selected: v === B.date,
              rangeStart: x?.start === B.date,
              rangeEnd: x?.end === B.date,
              inRange: x?.start !== void 0 && x?.end !== void 0 && se(x.start) <= se(B.date) && se(B.date) <= se(x.end),
              count: a?.[B.date] ?? 0,
              disabled: r !== void 0 && se(B.date) < se(r) || i !== void 0 && se(B.date) > se(i),
              focusable: C,
              mode: l,
              isToday: G(B) === G(f),
              onPick: P
            },
            B.date
          );
        }) }, $))
      ]
    }
  );
}
function Cr({
  day: e,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: i,
  count: s,
  disabled: l,
  focusable: d,
  mode: m,
  isToday: c,
  onPick: h
}) {
  const p = m !== "view" && !l, { isPressed: b, pressProps: f } = H({
    onPress: () => h(e),
    disabled: !p
  }), g = $r(e, c, s), k = [
    "mds-month-cell-button",
    n || a || r ? "mds-month-cell-button--selected" : "",
    i ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    c ? "mds-month-cell-button--today" : "",
    b ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), v = /* @__PURE__ */ u("span", { className: s >= 1 ? "mds-month-dots" : "mds-month-dots mds-month-dots--empty", "aria-hidden": "true", children: [
    s >= 1 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
    s >= 2 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
    s >= 3 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null
  ] }), x = /* @__PURE__ */ t("span", { className: "mds-month-mark", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) });
  return /* @__PURE__ */ t("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || i ? !0 : void 0, children: m === "view" ? /* @__PURE__ */ u("span", { className: "mds-month-cell-static", "data-day": e.date, children: [
    x,
    v
  ] }) : /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: k,
      "aria-label": g,
      disabled: l,
      tabIndex: d ? 0 : -1,
      "data-day": e.date,
      ...p ? f : {},
      children: [
        x,
        v
      ]
    }
  ) });
}
function Tr(e, n, a) {
  const r = dt(e, n), i = (new Date(Date.UTC(e, n - 1, 1)).getUTCDay() - a + 7) % 7, s = [];
  for (let d = 0; d < i; d += 1) s.push(null);
  for (let d = 1; d <= r; d += 1)
    s.push({ year: e, month: n, day: d, date: W({ year: e, month: n, day: d }) });
  for (; s.length % 7 !== 0; ) s.push(null);
  const l = [];
  for (let d = 0; d < s.length; d += 7) l.push(s.slice(d, d + 7));
  return l;
}
function $r(e, n, a) {
  let r = o("month.srCell", {
    day: e.day,
    month: o(Ot[e.month]),
    weekday: o(Je[Zr(e)])
  });
  return n && (r = o("month.srCellToday", { name: r, today: o("dateWord.today") })), a > 0 && (r = o("month.srCellCount", { name: r, counted: rt(a, Bt.dayItems) })), r;
}
function Zr(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function Ir(e) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = Vr(n.dataset.day);
  if (!a) return;
  e.preventDefault();
  const r = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : e.key === "ArrowUp" ? -7 : 7, i = W(ve(G(a) + r)), s = e.currentTarget.querySelector(`button[data-day="${i}"]`);
  s && !s.disabled && s.focus();
}
function Vr(e) {
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)))
    return { year: i, month: r, day: a };
}
const ao = [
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
  variant: e = "primary",
  mode: n = "surface",
  size: a = "md",
  loading: r = !1,
  leading: i,
  trailing: s,
  onPress: l,
  onLongPress: d,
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
    onLongPress: d,
    disabled: m || r
  }), x = Ht(r), w = [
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
      className: w,
      disabled: m,
      "aria-busy": r || void 0,
      children: [
        x ? /* @__PURE__ */ t("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : i ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: i }) : null,
        /* @__PURE__ */ t("span", { className: "mds-button-label", children: f }),
        s ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: s }) : null
      ]
    }
  );
}
const ro = [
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
function he({
  label: e,
  onPress: n,
  loading: a = !1,
  disabled: r = !1,
  describedBy: i,
  caption: s,
  onRetry: l,
  leading: d = !0,
  trailing: m,
  className: c,
  id: h,
  style: p,
  ref: b,
  ...f
}) {
  const g = bn(), k = g.keyboardHeight > 0 ? {
    bottom: `calc(${g.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, v = ["mds-action-bar", d ? "mds-action-bar--more" : "", c].filter(Boolean).join(" ");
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
        s ? /* @__PURE__ */ t(we, { variant: "text", onPress: l, className: "mds-action-bar-secondary", children: s }) : null,
        /* @__PURE__ */ t(
          we,
          {
            variant: "primary",
            onPress: n,
            loading: a,
            disabled: r,
            "aria-describedby": i,
            leading: m,
            className: "mds-action-bar-primary",
            children: e
          }
        )
      ]
    }
  );
}
const io = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function lt({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...c
}) {
  return /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-segmented", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      ...c,
      children: e.map((h) => /* @__PURE__ */ t(
        Lr,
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
function Lr({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = H({ onPress: () => r(e.value), disabled: a }), l = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    i ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: l,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-segmented-segment-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: e.label })
      ]
    }
  );
}
const so = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], Ue = /* @__PURE__ */ new Set();
function oe({
  label: e,
  variant: n = "detail",
  children: a,
  onDismiss: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const c = L(null), [h, p] = N(0), [b, f] = N(!1), [g, k] = N(!1), v = L(0), x = L(0), w = L(0), y = L(null), A = L(r);
  _(() => {
    A.current = r;
  }, [r]);
  const P = ee(() => {
    y.current?.focus?.(), A.current();
  }, []), [S] = N(() => /* @__PURE__ */ Symbol("sheet")), [$] = N(() => (Ue.add(S), Ue.size >= 2 ? 2 : 1));
  _(
    () => () => {
      Ue.delete(S);
    },
    [S]
  );
  const B = () => {
    const T = c.current?.querySelector(".mds-sheet-panel");
    return T ? T.getBoundingClientRect().height * 0.3 : 0;
  }, Z = ee(() => {
    if (g) return;
    y.current = document.activeElement ?? null, k(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (D) => setTimeout(() => D(performance.now()), 0))(() => {
      const D = c.current?.querySelector(".mds-sheet-panel");
      if (!D) {
        P();
        return;
      }
      const X = getComputedStyle(D).transitionDuration, F = X && X !== "0s" && X !== "";
      if (D.style.transform = "translateY(100%)", !F) {
        P();
        return;
      }
      const V = (U) => {
        U.propertyName === "transform" && (D.removeEventListener("transitionend", V), P());
      };
      D.addEventListener("transitionend", V);
    });
  }, [g, P]), C = (T) => {
    if (!b) return;
    const D = performance.now(), X = D - w.current;
    X > 0 && (v.current = (T.clientY - x.current) / X), x.current = T.clientY, w.current = D, p(Math.max(0, T.clientY - j.current));
  }, j = L(0), I = (T) => {
    const D = T.target, X = c.current?.querySelector(".mds-sheet-body");
    if (!(X?.contains(D) && X && X.scrollTop > 0)) {
      if (g) {
        const V = c.current?.querySelector(".mds-sheet-panel");
        V && (V.style.transform = h ? `translateY(${h}px)` : ""), k(!1);
      }
      v.current = 0, x.current = T.clientY, w.current = performance.now(), f(!0), T.currentTarget.setPointerCapture?.(T.pointerId);
    }
  }, E = () => {
    if (!b) return;
    f(!1);
    const T = h > B(), D = v.current > 0.6;
    T || D ? Z() : p(0);
  };
  _(() => {
    const T = (D) => {
      D.key === "Escape" && Z();
    };
    return window.addEventListener("keydown", T), () => window.removeEventListener("keydown", T);
  }, [Z]);
  const z = [
    "mds-sheet",
    n === "form" ? "mds-sheet--form" : "",
    $ === 2 ? "mds-sheet--stacked" : "",
    b ? "mds-sheet--dragging" : "",
    g ? "mds-sheet--closing" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: (T) => {
        c.current = T, typeof d == "function" ? d(T) : d && (d.current = T);
      },
      id: s,
      style: l,
      className: z,
      "data-ds-sheet-level": String($),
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
                    j.current = T.clientY - h, I(T);
                  },
                  onPointerMove: C,
                  onPointerUp: E,
                  onPointerCancel: E,
                  children: [
                    /* @__PURE__ */ t("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                    /* @__PURE__ */ t("header", { className: "mds-sheet-header", children: /* @__PURE__ */ t("h2", { className: "mds-sheet-title mds-type-title-section", children: e }) })
                  ]
                }
              ),
              /* @__PURE__ */ t("div", { className: "mds-sheet-close", children: /* @__PURE__ */ t(J, { label: e, onPress: Z, children: /* @__PURE__ */ t(Tt, {}) }) }),
              /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: a })
            ]
          }
        )
      ]
    }
  );
}
const oo = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked"
], zt = ["day", "week", "month"];
function Dr({
  value: e,
  items: n = zt,
  max: a,
  weekStart: r = 0,
  onChange: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...c
}) {
  const [h, p] = N(!1), b = Oe(e, r), f = Ce(), g = Et(b, r, f), k = ht(b, r, 1), v = ue(a), x = v !== void 0 && G(Ie(k)) > G(v), w = b.size === "day" || b.size === "week" || b.size === "month" ? jr(b.size, r, f) : void 0, y = w !== void 0 && !Mr(b, w), A = ["mds-period-switcher", s].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: m, id: l, style: d, className: A, "data-size": b.size, ...c, children: [
    /* @__PURE__ */ t(
      J,
      {
        label: o(bt(b.size, -1)),
        onPress: () => i?.(ht(b, r, -1)),
        children: /* @__PURE__ */ t(In, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ t(Rr, { text: g.text }) : /* @__PURE__ */ t(
      Fr,
      {
        name: o("period.srName", { spoken: g.spoken }),
        text: g.text,
        onOpen: () => p(!0)
      }
    ),
    /* @__PURE__ */ t(
      J,
      {
        label: o(bt(b.size, 1)),
        onPress: () => i?.(k),
        disabled: x,
        children: /* @__PURE__ */ t(Ee, { size: 24 })
      }
    ),
    y && w ? /* @__PURE__ */ t(
      we,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        onPress: () => i?.(w),
        children: o(qr(b.size))
      }
    ) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: g.spoken }),
    h && n.length > 1 ? /* @__PURE__ */ t(
      Er,
      {
        value: b,
        items: n,
        weekStart: r,
        onResize: (P) => {
          i?.(P), p(!1);
        },
        onDismiss: () => p(!1)
      }
    ) : null
  ] });
}
function Fr({
  name: e,
  text: n,
  onOpen: a
}) {
  const { isPressed: r, pressProps: i } = H({ onPress: a }), s = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("button", { type: "button", className: s, "aria-label": e, ...i, children: [
    /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: n }, n),
    /* @__PURE__ */ t(Ct, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function Rr({ text: e }) {
  return /* @__PURE__ */ t("span", { className: "mds-period-label", children: /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: e }, e) });
}
function Er({
  value: e,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: i
}) {
  const [s, l] = N(!1), d = zt.filter((m) => n.includes(m)).map((m) => ({
    value: m,
    label: o(zr(m))
  }));
  return /* @__PURE__ */ u(oe, { label: o("period.sheetTitle"), onDismiss: i, children: [
    d.length > 1 ? /* @__PURE__ */ t(
      lt,
      {
        label: o("period.sizeGroup"),
        leading: d,
        value: e.size === "custom" ? "" : e.size,
        onChange: (m) => {
          r(Oe({ size: m, start: e.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ t(Or, { armed: s, onArm: () => l(!0) }) : null,
    s ? /* @__PURE__ */ t(he, { label: o("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function Or({ armed: e, onArm: n }) {
  const { isPressed: a, pressProps: r } = H({ onPress: n }), i = [
    "mds-period-custom",
    e ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", className: i, "aria-pressed": e, ...r, children: /* @__PURE__ */ t("span", { className: "mds-period-custom-text mds-type-body-strong", children: o("period.custom") }) });
}
function zr(e) {
  return e === "day" ? "period.day" : e === "week" ? "period.week" : e === "month" ? "period.month" : "period.custom";
}
function bt(e, n) {
  return e === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : e === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : e === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function qr(e) {
  return e === "week" ? "period.thisWeek" : e === "month" ? "period.thisMonth" : "period.today";
}
const lo = [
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
function qt({ label: e, value: n, min: a, max: r, onChange: i, onDismiss: s }) {
  const [l, d] = N(() => {
    const c = ue(n) ?? Ce();
    return { size: "month", start: `01/${String(c.month).padStart(2, "0")}/${c.year}` };
  }), m = l.start.slice(3);
  return /* @__PURE__ */ u(oe, { label: e, onDismiss: s, children: [
    /* @__PURE__ */ t(Dr, { items: ["month"], value: l, onChange: d }),
    /* @__PURE__ */ t(
      Hr,
      {
        className: "mds-date-sheet-grid",
        month: m,
        mode: "single",
        weekStart: 0,
        value: Yr(n, m) ? n : void 0,
        min: a,
        max: r,
        onChange: (c) => typeof c == "string" && i?.(c)
      },
      m
    )
  ] });
}
function Yr(e, n) {
  const a = ue(e);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function co({
  label: e,
  value: n,
  min: a,
  max: r,
  onChange: i,
  optional: s = !1,
  disabled: l = !1,
  state: d = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const [f, g] = N(!1), k = [
    "mds-date-field",
    d === "error" ? "mds-date-field--error" : "",
    l ? "mds-date-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), v = n !== void 0 ? Et({ size: "day", start: n }, 0).spoken : void 0, x = v !== void 0 ? o("datePicker.srName", { label: e, date: v }) : e;
  return /* @__PURE__ */ u("span", { ref: p, id: c, style: h, className: k, ...b, children: [
    /* @__PURE__ */ t("span", { className: "mds-date-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      _r,
      {
        name: x,
        text: n,
        disabled: l,
        error: d === "error",
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        optional: s,
        onClearValue: () => i?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-field-error mds-type-caption", children: o("dateQuick.choose") }) : null,
    f ? /* @__PURE__ */ t(
      qt,
      {
        label: e,
        value: n,
        min: a,
        max: r,
        onChange: (w) => {
          i?.(w), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function _r({
  name: e,
  text: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  optional: l,
  onClearValue: d
}) {
  const { isPressed: m, pressProps: c } = H({ onPress: i, disabled: a }), h = [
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
          /* @__PURE__ */ t(Lt, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    l && s ? /* @__PURE__ */ t(J, { label: o("sr.clear"), disabled: a, onPress: d, children: /* @__PURE__ */ t(Me, { size: 20 }) }) : null
  ] });
}
const mo = [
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
function We(e) {
  if (!e) return Number.NaN;
  const n = e.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i) ? Number.NaN : i * 1e4 + r * 100 + a;
}
function uo({
  label: e,
  value: n,
  items: a,
  min: r,
  max: i,
  onChange: s,
  disabled: l = !1,
  state: d = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const [f, g] = N(!1), k = a.some((y) => y.value === n), v = n !== void 0 && !k ? n : void 0, x = (y) => {
    const A = We(y), P = We(r), S = We(i);
    return !!(Number.isFinite(A) && Number.isFinite(P) && A < P || Number.isFinite(A) && Number.isFinite(S) && A > S);
  }, w = [
    "mds-date-quick",
    d === "error" ? "mds-date-quick--error" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: p,
      id: c,
      style: h,
      className: w,
      role: "radiogroup",
      "aria-label": e,
      "data-value": n ?? "",
      ...b,
      children: [
        /* @__PURE__ */ u("div", { className: "mds-date-quick-row", children: [
          a.map((y) => /* @__PURE__ */ t(
            Ur,
            {
              item: y,
              selected: y.value === n,
              disabled: l || x(y.value),
              onChange: s
            },
            y.value
          )),
          /* @__PURE__ */ t(
            Wr,
            {
              customDate: v,
              disabled: l,
              onChange: s,
              onOpenSheet: () => g(!0)
            }
          )
        ] }),
        d === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-quick-error mds-type-caption", children: o("dateQuick.choose") }) : null,
        f ? /* @__PURE__ */ t(
          qt,
          {
            label: o("dateQuick.other"),
            value: v,
            min: r,
            max: i,
            onChange: (y) => {
              s?.(y), g(!1);
            },
            onDismiss: () => g(!1)
          }
        ) : null
      ]
    }
  );
}
function Ur({
  item: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = H({ onPress: () => r?.(e.value), disabled: a }), l = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: l,
      "aria-checked": n,
      "aria-label": o("dateQuick.chipName", { label: e.label, value: e.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
    }
  );
}
function Wr({
  customDate: e,
  disabled: n,
  onChange: a,
  onOpenSheet: r
}) {
  const i = e !== void 0, { isPressed: s, pressProps: l } = H({
    onPress: () => i ? a?.(e) : r(),
    disabled: n
  }), d = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    "mds-date-quick-chip--other",
    i ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": i,
      "aria-label": i ? e : o("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...l,
      children: i ? /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: e }) : /* @__PURE__ */ u(Y, { children: [
        /* @__PURE__ */ t(Lt, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: o("dateQuick.other") })
      ] })
    }
  );
}
const ho = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function Gr(e) {
  return e < 10 ? `0${e}` : String(e);
}
function Yt(e) {
  const n = Math.max(0, Math.min(1439, Math.round(e))), a = Math.floor(n / 60), r = n % 60, i = a < 12, l = `${a % 12 === 0 ? 12 : a % 12}:${Gr(r)}`;
  return {
    text: `${l} ${o(i ? "time.am" : "time.pm")}`,
    spoken: `${l} ${o(i ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const gt = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function po({
  label: e,
  value: n,
  step: a = 15,
  min: r,
  max: i,
  onChange: s,
  disabled: l = !1,
  state: d = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const [f, g] = N(!1), k = n !== void 0 ? Yt(n) : void 0, v = [
    "mds-time-field",
    d === "error" ? "mds-time-field--error" : "",
    l ? "mds-time-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { ref: p, id: c, style: h, className: v, ...b, children: [
    /* @__PURE__ */ t("span", { className: "mds-time-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Qr,
      {
        label: e,
        formatted: k,
        disabled: l,
        error: d === "error",
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-time-field-error mds-type-caption", children: o("timePicker.choose") }) : null,
    f ? /* @__PURE__ */ t(
      Xr,
      {
        label: e,
        value: n,
        step: a,
        min: r,
        max: i,
        onApply: (x) => {
          s?.(x), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function Qr({
  label: e,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: l
}) {
  const { isPressed: d, pressProps: m } = H({ onPress: i, disabled: a }), c = n ? o("timePicker.srName", { label: e, time: n.spoken }) : e, h = [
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
        className: h,
        "aria-label": c,
        disabled: a,
        "data-ds-exempt": "",
        ...m,
        children: [
          n ? /* @__PURE__ */ t("span", { className: "mds-time-field-text", children: n.text }) : /* @__PURE__ */ t("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ t(ot, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    s ? /* @__PURE__ */ t(J, { label: o("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ t(Me, { size: 20 }) }) : null
  ] });
}
function Xr({
  label: e,
  value: n,
  step: a,
  min: r,
  max: i,
  onApply: s,
  onDismiss: l
}) {
  const [d, m] = N(n), [c, h] = N(n !== void 0 && n >= 720 ? "pm" : "am"), p = d !== void 0 ? Yt(d) : void 0, b = c === "am", f = Kr(a), g = (w) => (r === void 0 || w >= r) && (i === void 0 || w <= i), k = (w) => f.some((y) => g(Ge(w, y, b))), v = (w) => gt.some((y) => g(Ge(y, w, b))), x = () => {
    d !== void 0 && s(d);
  };
  return /* @__PURE__ */ u(oe, { variant: "form", label: e, onDismiss: l, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-time-sheet-value mds-type-number-lg", children: p ? p.text : o("money.missing") }) }),
    /* @__PURE__ */ t(
      lt,
      {
        label: o("time.periodGroup"),
        leading: [
          { value: "am", label: o("time.am") },
          { value: "pm", label: o("time.pm") }
        ],
        value: c,
        onChange: (w) => {
          if (h(w === "pm" ? "pm" : "am"), d === void 0) return;
          const y = Math.floor(d / 60), A = y % 12 === 0 ? 12 : y % 12, P = w === "pm" ? 12 : 0, S = A % 12 + P;
          m(S * 60 + d % 60);
        }
      }
    ),
    /* @__PURE__ */ t(
      kt,
      {
        title: o("time.hour"),
        options: gt.map((w) => ({
          value: String(w),
          label: String(w),
          disabled: !k(w)
        })),
        selected: d === void 0 ? void 0 : String(Math.floor(d / 60) % 12 === 0 ? 12 : Math.floor(d / 60) % 12),
        onChange: (w) => {
          const y = Number.parseInt(w, 10), A = d === void 0 ? 0 : d % 60;
          m(Ge(y, A, b));
        }
      }
    ),
    /* @__PURE__ */ t(
      kt,
      {
        title: o("time.minutes"),
        options: f.map((w) => ({
          value: String(w),
          label: w < 10 ? `0${w}` : String(w),
          disabled: !v(w)
        })),
        selected: d === void 0 ? void 0 : String(d % 60),
        onChange: (w) => {
          const y = Number.parseInt(w, 10), A = d === void 0 ? 12 : Math.floor(d / 60);
          m(A * 60 + y);
        }
      }
    ),
    /* @__PURE__ */ t(he, { label: o("timePicker.apply"), onPress: x, disabled: d === void 0, leading: !0 })
  ] });
}
function Ge(e, n, a) {
  return (e % 12 + (a ? 0 : 12)) * 60 + n;
}
function Kr(e) {
  const n = e > 0 && 60 % e === 0 ? e : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function kt({
  title: e,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ u("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ t("span", { className: "mds-time-slot-title mds-type-label-strong", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": e, children: n.map((i) => /* @__PURE__ */ t(
      Jr,
      {
        option: i,
        selected: i.value === a,
        onChange: r
      },
      i.value
    )) })
  ] });
}
function Jr({
  option: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = H({ onPress: () => a(e.value), disabled: e.disabled }), s = [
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
      className: s,
      "aria-checked": n,
      "aria-label": e.label,
      disabled: e.disabled,
      "data-ds-exempt": e.disabled ? void 0 : "",
      ...i,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-time-slot-chip-label", children: e.label })
    }
  );
}
const fo = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function ei(e) {
  return e === 1 ? o("duration.hourOne") : e === 2 ? o("duration.hourTwo") : `${e} ${e >= 3 && e <= 10 ? o("duration.hourFew") : o("duration.hourMany")}`;
}
function ti(e) {
  return e === 1 ? o("duration.minuteOne") : e === 2 ? o("duration.minuteTwo") : `${e} ${e >= 3 && e <= 10 ? o("duration.minuteFew") : o("duration.minuteMany")}`;
}
function et(e) {
  const n = Math.max(0, Math.min(1440, Math.round(e))), a = Math.floor(n / 60), r = n % 60, i = [];
  return a > 0 && i.push(ei(a)), r === 30 && a > 0 ? i.push(o("duration.half")) : r > 0 && i.push(`${a > 0 ? o("duration.and") : ""}${ti(r)}`), i.join(" ");
}
const ni = [15, 30, 45, 60, 90, 120, 180, 240];
function bo({
  label: e,
  value: n,
  min: a = 15,
  max: r = 720,
  step: i = 15,
  onChange: s,
  disabled: l = !1,
  className: d,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const [b, f] = N(!1), g = [
    "mds-duration-field",
    l ? "mds-duration-field--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { ref: h, id: m, style: c, className: g, ...p, children: [
    /* @__PURE__ */ t("span", { className: "mds-duration-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      ai,
      {
        label: e,
        text: n !== void 0 ? et(n) : void 0,
        disabled: l,
        onOpen: () => f(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    b ? /* @__PURE__ */ t(
      ri,
      {
        label: e,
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
function ai({
  label: e,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: i,
  onClearValue: s
}) {
  const { isPressed: l, pressProps: d } = H({ onPress: r, disabled: a }), m = n ? o("durationPicker.srName", { label: e, duration: n }) : e, c = [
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
        ...d,
        children: /* @__PURE__ */ t("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    i ? /* @__PURE__ */ t(J, { label: o("sr.clear"), disabled: a, onPress: s, children: /* @__PURE__ */ t(Me, { size: 20 }) }) : null
  ] });
}
function ri({
  label: e,
  value: n,
  min: a,
  max: r,
  step: i,
  onApply: s,
  onDismiss: l
}) {
  const [d, m] = N(n), c = d !== void 0 ? et(d) : void 0;
  return /* @__PURE__ */ u(oe, { label: e, onDismiss: l, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: c ?? o("money.missing") }) }),
    /* @__PURE__ */ t("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": o("duration.common"), children: ni.map((h) => /* @__PURE__ */ t(
      ii,
      {
        label: et(h),
        selected: d === h,
        onChange: () => m(h)
      },
      h
    )) }),
    /* @__PURE__ */ u("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ t("span", { className: "mds-duration-other-title mds-type-label-strong", children: o("duration.other") }),
      /* @__PURE__ */ t(
        Ar,
        {
          label: o("duration.other"),
          value: d,
          min: a,
          max: r,
          step: i,
          onChange: (h) => m(Math.min(Math.max(h, a), r))
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: c ?? "" }),
      /* @__PURE__ */ t("span", { className: "mds-duration-other-text mds-type-body", children: c ?? "" })
    ] }),
    /* @__PURE__ */ t(
      he,
      {
        label: o("durationPicker.apply"),
        onPress: () => d !== void 0 && s(d),
        disabled: d === void 0,
        leading: !0
      }
    )
  ] });
}
function ii({
  label: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = H({ onPress: a }), s = [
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
      className: s,
      "aria-checked": n,
      "aria-label": e,
      "data-ds-exempt": "",
      ...i,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-duration-common-chip-label", children: e })
    }
  );
}
const go = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function ze({
  label: e,
  trailing: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  return /* @__PURE__ */ u(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-empty-state", a].filter(Boolean).join(" "),
      ...l,
      children: [
        /* @__PURE__ */ t("p", { className: "mds-empty-state-sentence", children: e }),
        n ? /* @__PURE__ */ t("div", { className: "mds-empty-state-action", children: n }) : null
      ]
    }
  );
}
const ko = ["default", "withAction"], si = {
  done: ma,
  waiting: ha
};
function oi(e) {
  let n = e.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function q({
  size: e = "md",
  variant: n = "surface",
  value: a,
  tone: r,
  children: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...c
}) {
  const h = r === "done" || r === "waiting" ? si[r] : null, p = i ? void 0 : a ? oi(a) : void 0, b = [
    "mds-entity-mark",
    `mds-entity-mark--${e}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { ref: m, id: l, style: d, className: b, "aria-hidden": "true", ...c, children: [
    i ?? (p ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-initial", children: p }) : null),
    h ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ t(h, { size: 14 }) }) : null
  ] });
}
const vo = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImageRule"
];
function vt(e) {
  return e != null && typeof e != "string";
}
function xe({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: i,
  trailing: s,
  onPress: l,
  landed: d = !1,
  disabled: m = !1,
  className: c,
  id: h,
  style: p,
  ref: b,
  ...f
}) {
  const { isPressed: g, pressProps: k } = H({ onPress: () => l?.(), disabled: m }), v = l !== void 0, x = [
    "mds-object-row",
    vt(e) ? "mds-object-row--icon" : "",
    g ? "mds-object-row--pressed" : "",
    d ? "mds-object-row--landed" : "",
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
        vt(e) ? (
          /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
             icon 20 in text-secondary — no 44 mark box, a row-plain height. */
          /* @__PURE__ */ t("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: e })
        ) : /* @__PURE__ */ t(q, { size: "md", tone: n, value: typeof e == "string" ? e : a }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: a }),
          r ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: r }) : null
        ] }),
        i !== void 0 || s ? /* @__PURE__ */ u("span", { className: "mds-object-row-end", children: [
          i !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: typeof i == "string" ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: i }) : (
            /* A Money node renders itself (its own LTR isolation, sign,
               unit and hidden-amounts behaviour) — never re-wrapped. */
            i
          ) }) : null,
          s ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: s }) : null
        ] }) : null
      ]
    }
  );
}
const xo = [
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
  ref: i,
  ...s
}) {
  return /* @__PURE__ */ t(
    "span",
    {
      ref: i,
      id: a,
      style: r,
      "aria-hidden": "true",
      className: ["mds-skeleton", `mds-skeleton--${e}`, n].filter(Boolean).join(" "),
      ...s
    }
  );
}
const yo = ["body", "caption", "hero", "mark"], di = [0, 1, 2];
function wo({
  label: e,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: i = !1,
  onChange: s,
  disabled: l = !1,
  state: d = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const [f, g] = N(!1), k = [
    "mds-party-field",
    d === "error" ? "mds-party-field--error" : "",
    l ? "mds-party-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), v = n !== void 0 ? o("party.srName", { label: e, name: n.label }) : o("party.srNone", { label: e });
  return /* @__PURE__ */ u("span", { ref: p, id: c, style: h, className: k, ...b, children: [
    /* @__PURE__ */ t("span", { className: "mds-party-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      li,
      {
        name: v,
        party: n,
        disabled: l,
        error: d === "error",
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-party-field-error mds-type-caption", children: o("party.choose") }) : null,
    f ? /* @__PURE__ */ t(
      ci,
      {
        label: e,
        value: n,
        items: a,
        mode: r,
        loading: i,
        onPick: (x) => {
          s?.(x), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function li({
  name: e,
  party: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: l
}) {
  const { isPressed: d, pressProps: m } = H({ onPress: i, disabled: a }), c = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    d ? "mds-picker-field-box--pressed" : "",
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
        children: n ? /* @__PURE__ */ u(Y, { children: [
          /* @__PURE__ */ t(q, { size: "sm", value: n.label }),
          /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    s ? /* @__PURE__ */ t(J, { label: o("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ t(Me, { size: 20 }) }) : null
  ] });
}
function ci({
  label: e,
  value: n,
  items: a,
  mode: r,
  loading: i,
  onPick: s,
  onDismiss: l
}) {
  const [d, m] = N(""), c = L(null);
  _(() => {
    c.current?.querySelector("input")?.focus();
  }, []);
  const h = d.trim().toLowerCase(), p = h ? a.filter((k) => k.label.toLowerCase().includes(h)) : a, b = h && a.some((k) => k.label.trim().toLowerCase() === h), f = d.trim(), g = f !== "" && !b;
  return /* @__PURE__ */ t(oe, { label: e, onDismiss: l, children: /* @__PURE__ */ u("div", { ref: c, className: "mds-party-sheet", children: [
    /* @__PURE__ */ t(
      fr,
      {
        label: e,
        placeholder: o("search.in", { area: e }),
        value: d,
        onChange: m
      }
    ),
    i ? /* @__PURE__ */ t("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: di.map((k) => /* @__PURE__ */ u("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ t(M, { variant: "mark" }),
      /* @__PURE__ */ u("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ t(M, { variant: "body" }),
        /* @__PURE__ */ t(M, { variant: "caption" })
      ] })
    ] }, k)) }) : p.length === 0 && !g ? a.length === 0 ? /* @__PURE__ */ t(ze, { label: o("party.empty") }) : null : /* @__PURE__ */ u("div", { className: "mds-party-rows", role: "listbox", "aria-label": e, children: [
      g ? /* @__PURE__ */ t(
        ui,
        {
          name: f,
          role: r,
          onPick: () => s({ value: f, label: f })
        }
      ) : null,
      p.map((k) => /* @__PURE__ */ t(
        mi,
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
function mi({
  party: e,
  selected: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = H({ onPress: a }), s = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("div", { className: s, role: "option", "aria-selected": n, children: /* @__PURE__ */ t(
    xe,
    {
      label: e.label,
      caption: e.caption,
      leading: e.label,
      value: e.debt !== void 0 ? /* @__PURE__ */ t(te, { value: e.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ t(be, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...i
    }
  ) });
}
function ui({
  name: e,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = H({ onPress: a }), s = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), l = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", d = o("party.add", { name: e, role: o(l) }), m = o("party.srAdd", { name: e, role: o(l) });
  return /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: s,
      "aria-label": m,
      ...i,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ t(Vt, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-party-add-text mds-type-body-strong", children: d })
      ]
    }
  );
}
const No = [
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
function Ao({
  label: e,
  items: n,
  value: a,
  direction: r = "out",
  onChange: i,
  disabled: s = !1,
  state: l = "idle",
  className: d,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const [b, f] = N(!1), g = [
    "mds-fund-picker",
    l === "error" ? "mds-fund-picker--error" : "",
    s ? "mds-fund-picker--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: h, id: m, style: c, className: g, "data-count": n.length, ...p, children: [
    n.length === 1 ? /* @__PURE__ */ t(hi, { fund: n[0], direction: r, disabled: s, onOpen: () => f(!0) }) : n.length <= 4 ? /* @__PURE__ */ t(
      pi,
      {
        label: e,
        items: n,
        value: a,
        disabled: s,
        onChange: i
      }
    ) : /* @__PURE__ */ t(Y, { children: /* @__PURE__ */ t(
      bi,
      {
        label: e,
        fund: n.find((k) => k.value === a),
        disabled: s,
        onOpen: () => f(!0)
      }
    ) }),
    l === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-picker-error mds-type-caption", children: o("fund.choose") }) : null,
    b ? /* @__PURE__ */ t(
      gi,
      {
        label: e,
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
function hi({
  fund: e,
  direction: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = H({ onPress: r, disabled: a }), l = [
    "mds-fund-single",
    i ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("button", { type: "button", className: l, disabled: a, ...s, children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: e.leading }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-prefix mds-type-label", children: o(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-name mds-type-body-strong", children: e.label })
  ] });
}
function pi({
  label: e,
  items: n,
  value: a,
  disabled: r,
  onChange: i
}) {
  const { hidden: s } = de();
  return /* @__PURE__ */ u("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-chips-label mds-type-label", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": e, children: n.map((l) => /* @__PURE__ */ t(
      fi,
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
function fi({
  fund: e,
  selected: n,
  hidden: a,
  disabled: r,
  onChange: i
}) {
  const { isPressed: s, pressProps: l } = H({ onPress: i, disabled: r || e.disabled }), d = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let m = e.label;
  if (e.balance !== void 0) {
    const c = Q(e.balance, { hidden: a, texts: R() });
    m = o("fund.srChip", { name: m, balance: c.aria });
  }
  return e.disabled && (m = o("fund.srChipDisabled", { name: m })), /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": n,
      "aria-label": m,
      disabled: r || e.disabled,
      "data-ds-exempt": "",
      ...l,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: e.leading }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: e.label }),
        e.balance !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ t(te, { value: e.balance }) }) : null
      ]
    }
  );
}
function bi({
  label: e,
  fund: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = H({ onPress: r, disabled: a }), l = [
    "mds-text-field-input",
    "mds-picker-field-box",
    i ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ t("button", { type: "button", className: l, "aria-label": e, disabled: a, ...s, children: n ? /* @__PURE__ */ u(Y, { children: [
      /* @__PURE__ */ t("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function gi({
  label: e,
  items: n,
  value: a,
  onPick: r,
  onDismiss: i
}) {
  return /* @__PURE__ */ t(oe, { label: e, onDismiss: i, children: /* @__PURE__ */ t("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": e, children: n.map((s) => {
    const l = s.disabled;
    return /* @__PURE__ */ t(
      xe,
      {
        label: s.label,
        leading: s.leading,
        value: s.balance !== void 0 ? /* @__PURE__ */ t(te, { value: s.balance }) : void 0,
        trailing: s.value === a ? /* @__PURE__ */ t(be, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: l,
        onPress: l ? void 0 : () => r(s.value)
      },
      s.value
    );
  }) }) });
}
const So = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function _t({
  label: e,
  caption: n,
  value: a,
  onPress: r,
  onDismiss: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...c
}) {
  const h = L(null);
  return _(() => {
    h.current?.focus();
  }, []), /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-confirm-sheet", s].filter(Boolean).join(" "),
      ...c,
      children: /* @__PURE__ */ u(
        oe,
        {
          label: e,
          onDismiss: i,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ u("div", { className: "mds-confirm-sheet-head", children: [
              /* @__PURE__ */ t("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ t(It, {}) }),
              /* @__PURE__ */ t("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: e }),
              /* @__PURE__ */ t("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ u("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ t(
                we,
                {
                  ref: h,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: i,
                  children: o("button.back")
                }
              ),
              /* @__PURE__ */ t(we, { variant: "danger", className: "mds-confirm-sheet-confirm", onPress: r, children: a })
            ] })
          ]
        }
      )
    }
  );
}
const Po = [
  "default",
  "focused",
  "pressed"
], ki = {
  done: $t,
  waiting: Gn,
  problem: st,
  info: Kn
}, vi = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function ne({
  tone: e,
  label: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = e === "neutral" ? null : ki[e], m = ["mds-status-badge", `mds-status-badge--${e}`, a].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("span", { ref: s, id: r, style: i, className: m, ...l, children: /* @__PURE__ */ u("span", { className: "mds-status-badge-content", children: [
    d ? /* @__PURE__ */ t(d, { size: 14 }) : null,
    /* @__PURE__ */ t("span", { className: "mds-status-badge-label", children: n ?? o(vi[e]) })
  ] }, e) });
}
const Bo = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel"
], xi = 5 * 1024 * 1024, yi = "image/jpeg,image/png,image/webp", wi = ["image/jpeg", "image/png", "image/webp"], Ni = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function jo({
  label: e,
  items: n,
  max: a = 6,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: l,
  id: d,
  style: m,
  ref: c,
  ...h
}) {
  const [p, b] = N([]), [f, g] = N(void 0), [k, v] = N(void 0), [x, w] = N(void 0), y = L(null), A = ["mds-photo-uploader", i ? "mds-photo-uploader--disabled" : "", l].filter(Boolean).join(" "), P = L(""), [S, $] = N(""), B = (j) => {
    if (!j || j.length === 0) return;
    const I = [], E = [];
    for (const z of Array.from(j)) {
      if (z.size > xi) {
        I.includes("photo.tooBig") || I.push("photo.tooBig");
        continue;
      }
      if (!wi.includes(z.type)) {
        I.includes("photo.badType") || I.push("photo.badType");
        continue;
      }
      if (n.length + E.length >= a) {
        I.includes("photo.tooMany") || I.push("photo.tooMany");
        continue;
      }
      E.push({ value: `${z.name}-${z.size}`, url: URL.createObjectURL(z), state: "uploading" });
    }
    E.length > 0 ? (b(I.filter((z) => z !== "photo.tooMany" || E.length === 0)), P.current = o("photo.srUploading"), $(P.current), r?.([...n, ...E]), I.length > 0 && b(I)) : b(I);
  }, Z = (j, I) => {
    const E = n.findIndex((D) => D.value === j), z = E + I;
    if (E < 0 || z < 0 || z >= n.length) return n;
    const T = [...n];
    return [T[E], T[z]] = [T[z], T[E]], T;
  }, C = n.find((j) => j.value === f);
  return /* @__PURE__ */ u("div", { ref: c, id: d, style: m, className: A, ...h, children: [
    /* @__PURE__ */ u("div", { className: "mds-photo-grid", role: "list", "aria-label": e, children: [
      n.length < a ? /* @__PURE__ */ t(
        Ai,
        {
          disabled: i,
          onOpen: () => y.current?.click()
        }
      ) : null,
      n.map((j, I) => /* @__PURE__ */ t(
        Si,
        {
          item: j,
          index: I,
          total: n.length,
          disabled: i,
          dragging: x === j.value,
          onMenu: () => g(j.value),
          onRetry: () => r?.(
            n.map((E) => E.value === j.value ? { ...E, state: "uploading" } : E)
          ),
          onDragStart: () => w(j.value),
          onDragOver: (E) => {
            if (E !== j.value) {
              const z = n.findIndex((D) => D.value === j.value), T = n.findIndex((D) => D.value === E);
              if (z >= 0 && T >= 0) {
                const D = [...n];
                [D[z], D[T]] = [D[T], D[z]], r?.(D);
              }
            }
          },
          onDragEnd: () => w(void 0)
        },
        j.value
      ))
    ] }),
    p.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: p.map((j) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: o(Ni[j]) }, j)) }) : null,
    s === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: o("photo.needOne") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: S }),
    /* @__PURE__ */ t(
      "input",
      {
        ref: y,
        type: "file",
        accept: yi,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: i,
        onChange: (j) => {
          B(j.target.files), j.target.value = "";
        }
      }
    ),
    C ? /* @__PURE__ */ t(oe, { label: e, onDismiss: () => g(void 0), children: /* @__PURE__ */ u("div", { className: "mds-photo-menu", role: "menu", "aria-label": e, children: [
      Qe(C, n) > 0 ? /* @__PURE__ */ t(Te, { label: o("photo.makeCover"), onPress: () => {
        r?.([C, ...n.filter((j) => j.value !== C.value)]), g(void 0);
      } }) : null,
      Qe(C, n) > 0 ? /* @__PURE__ */ t(Te, { label: o("photo.moveEarlier"), onPress: () => {
        r?.(Z(C.value, -1)), g(void 0);
      } }) : null,
      Qe(C, n) < n.length - 1 ? /* @__PURE__ */ t(Te, { label: o("photo.moveLater"), onPress: () => {
        r?.(Z(C.value, 1)), g(void 0);
      } }) : null,
      /* @__PURE__ */ t(Te, { label: o("photo.delete"), danger: !0, onPress: () => {
        v(C.value), g(void 0);
      } })
    ] }) }) : null,
    k ? /* @__PURE__ */ t(
      _t,
      {
        label: o("photo.confirmTitle"),
        caption: o("photo.confirmCaption"),
        value: o("photo.delete"),
        onPress: () => {
          r?.(n.filter((j) => j.value !== k)), v(void 0);
        },
        onDismiss: () => v(void 0)
      }
    ) : null
  ] });
}
function Qe(e, n) {
  return n.findIndex((a) => a.value === e.value);
}
function Ai({ disabled: e, onOpen: n }) {
  const { isPressed: a, pressProps: r } = H({ onPress: n, disabled: e }), i = [
    "mds-photo-tile",
    "mds-photo-add",
    a ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: i,
      "aria-label": o("photo.add"),
      disabled: e,
      "data-ds-check": "photo-uploader",
      ...r,
      children: [
        /* @__PURE__ */ t(Dt, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-photo-add-label mds-type-caption-strong", children: o("photo.add") })
      ]
    }
  );
}
function Si({
  item: e,
  index: n,
  total: a,
  disabled: r,
  dragging: i,
  onMenu: s,
  onRetry: l,
  onDragStart: d,
  onDragOver: m,
  onDragEnd: c
}) {
  const h = n === 0, p = e.state === "uploading", b = e.state === "failed", f = h ? o("photo.srTileCover", { index: n + 1, total: a, cover: o("photo.cover") }) : o("photo.srTile", { index: n + 1, total: a }), { pressProps: g } = H({
    onPress: () => {
    },
    onLongPress: d,
    disabled: r || p
  }), k = [
    "mds-photo-tile",
    "mds-photo-photo",
    p ? "mds-photo-photo--uploading" : "",
    b ? "mds-photo-photo--failed" : "",
    i ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return _(() => {
    if (b) {
      const v = document.createElement("span");
      v.className = "mds-visually-hidden", v.setAttribute("role", "alert"), v.textContent = o("photo.srFailed"), document.body.appendChild(v);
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
      "aria-label": b ? o("photo.srTileFailed", { name: f }) : f,
      onPointerOver: i ? (v) => {
        const x = v.currentTarget.dataset.photo;
        x && m(x);
      } : void 0,
      "data-photo": e.value,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-photo-frame", ...i ? {} : g, onPointerUp: i ? c : void 0, children: e.url ? /* @__PURE__ */ t("img", { src: e.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ t("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        h ? /* @__PURE__ */ t("span", { className: "mds-photo-cover", children: /* @__PURE__ */ t(ne, { tone: "neutral", label: o("photo.cover") }) }) : null,
        !p && !b ? /* @__PURE__ */ t("span", { className: "mds-photo-more", children: /* @__PURE__ */ t(J, { label: o("photo.more"), onPress: s, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Zt, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        b ? /* @__PURE__ */ t("span", { className: "mds-photo-retry", children: /* @__PURE__ */ t(J, { label: o("photo.retry"), onPress: l, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(na, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function Te({ label: e, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: i } = H({ onPress: a }), s = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", role: "menuitem", className: s, ...i, children: /* @__PURE__ */ t("span", { className: "mds-photo-menu-label mds-type-body-strong", children: e }) });
}
const Mo = [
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
], xt = 60, Pi = 50, Bi = [0.4, 0.7, 1, 0.6, 0.35];
function Ho({
  value: e,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: i = !1,
  supported: s = !0,
  className: l,
  id: d,
  style: m,
  ref: c,
  ...h
}) {
  const [p, b] = N(!1), [f, g] = N(0), [k, v] = N(!0), [x, w] = N(void 0), y = L(null), A = ["mds-voice-input", r ? "mds-voice-input--disabled" : "", l].filter(Boolean).join(" "), [P, S] = N("");
  _(() => {
    if (!p) return;
    const j = window.setInterval(() => {
      g((I) => I + 1 >= xt ? (b(!1), w(o("voice.endedAtMinute")), S(o("voice.endedAtMinute")), xt) : I + 1);
    }, 1e3);
    return () => window.clearInterval(j);
  }, [p]), _(() => {
    !p && f > 0 && y.current?.focus();
  }, [p, f]);
  const $ = () => {
    g(0), v(!0), w(void 0), b(!0), S(o("voice.started"));
  }, B = () => {
    b(!1), (e === void 0 || e === "") && v(!1), S(o("voice.ended"));
  }, Z = `${Math.floor(f / 60)}:${String(f % 60).padStart(2, "0")}`, C = f >= Pi;
  return /* @__PURE__ */ u("div", { ref: c, id: d, style: m, className: A, ...h, children: [
    p ? /* @__PURE__ */ u("div", { className: "mds-voice-bar", role: "status", "aria-label": o("voice.recording"), children: [
      /* @__PURE__ */ t("span", { className: "mds-voice-wave", "aria-hidden": "true", children: Bi.map((j, I) => /* @__PURE__ */ t("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": j }, I)) }),
      /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", children: o("voice.recordingWord") }),
      /* @__PURE__ */ u("span", { className: C ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        Z,
        C ? ` ${o("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ t(J, { label: o("voice.stop"), onPress: B, children: /* @__PURE__ */ t(za, { size: 24 }) })
    ] }) : /* @__PURE__ */ u("div", { className: "mds-voice-row", children: [
      s ? /* @__PURE__ */ t(J, { label: o("voice.start"), onPress: $, disabled: r || n === "loading", children: /* @__PURE__ */ t(Ea, { size: 24 }) }) : null,
      e !== void 0 || !k || f > 0 ? /* @__PURE__ */ u("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ t(
          He,
          {
            label: o("voice.review"),
            value: e ?? "",
            onChange: a,
            disabled: r,
            ref: y
          }
        ),
        /* @__PURE__ */ t(we, { variant: "primary", onPress: () => {
        }, disabled: e === void 0 || e === "", children: o("voice.send") })
      ] }) : null
    ] }),
    k ? null : /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: o("voice.heardNothing") }),
    x ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: x }) : null,
    i ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: o("voice.permission") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: P })
  ] });
}
const Co = [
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
], yt = je("quality.slide-confirm-ratio"), ji = je("motion.hold-confirm.ms"), Mi = je("motion.press-cancel-px");
function Hi() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const Ci = { max: 0, direction: "rtl" };
function To({
  label: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const c = L(null), h = L(null), [p, b] = N(0), [f, g] = N(!1), [k, v] = N(!1), [x, w] = N(!1), [y, A] = N(Ci), [P, S] = N(!1), $ = L({ x: 0, moved: !1 }), B = L(void 0), Z = ee(() => {
    const O = c.current?.getBoundingClientRect(), me = h.current?.getBoundingClientRect();
    if (!O || !me || O.width <= me.width) return y;
    const pe = {
      max: O.width - me.width,
      direction: window.getComputedStyle(c.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (pe.max !== y.max || pe.direction !== y.direction) && A(pe), pe;
  }, [y]);
  Ke(() => {
    Z();
  }), Ke(() => {
    if (typeof ResizeObserver > "u") return;
    const O = new ResizeObserver(() => Z());
    return c.current && O.observe(c.current), () => O.disconnect();
  }, [Z]);
  const C = r !== "idle", [j, I] = N(C);
  j !== C && (I(C), C || (b(0), S(!1))), _(
    () => () => window.clearTimeout(B.current),
    []
  );
  const E = () => {
    window.clearTimeout(B.current), v(!1), w(!1), S(!0), $.current.moved = !0;
    const O = Z();
    b(O.max), n?.();
  }, z = () => {
    v(!0), B.current = window.setTimeout(() => {
      E();
    }, ji);
  }, T = () => {
    window.clearTimeout(B.current), v(!1);
  }, D = (O) => {
    a || r !== "idle" || (Z(), $.current = { x: O.clientX, moved: !1 }, S(!1), g(!0), O.currentTarget.setPointerCapture?.(O.pointerId), z());
  }, X = (O) => {
    if (!f) return;
    const me = O.clientX - $.current.x;
    Math.abs(me) > Mi && ($.current.moved = !0, T());
    const pe = y.direction === "rtl" ? -me : me, Qt = Math.min(Math.max(pe, 0), y.max);
    b(Qt);
  }, F = (O, me) => {
    if (!f || (O.currentTarget.releasePointerCapture?.(O.pointerId), g(!1), T(), P)) return;
    const pe = y.max > 0 ? p / y.max : 0;
    me && pe >= yt ? (b(y.max), E()) : (me || ($.current.moved = !1), b(0));
  }, V = () => {
    if ($.current.moved) {
      $.current.moved = !1;
      return;
    }
    a || r !== "idle" || f || P || (T(), w(!0));
  }, U = (O) => {
    c.current = O, typeof d == "function" ? d(O) : d && (d.current = O);
  }, le = C || P ? y.max : p, K = y.max > 0 ? le / y.max : 0, ce = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    f ? "mds-slide-confirm--dragging" : "",
    k ? "mds-slide-confirm--holding" : "",
    !C && !P && K >= yt && y.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    i
  ].filter(Boolean).join(" "), qe = {
    transform: `translateX(${(y.direction === "rtl" ? -1 : 1) * le}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: f || Hi() ? "none" : "transform var(--mds-motion-standard-ms) var(--mds-motion-standard-ease)"
  };
  return /* @__PURE__ */ u(Y, { children: [
    /* @__PURE__ */ u(
      "button",
      {
        ref: U,
        type: "button",
        id: s,
        style: l,
        className: ce,
        disabled: a,
        "aria-disabled": C || void 0,
        "aria-busy": r === "loading" || void 0,
        "aria-label": o("slide.srName", { label: e }),
        onClick: V,
        ...m,
        children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - K, 0)) },
              children: e
            }
          ),
          /* @__PURE__ */ u(
            "span",
            {
              ref: h,
              className: "mds-slide-confirm-handle",
              style: qe,
              onPointerDown: D,
              onPointerMove: X,
              onPointerUp: (O) => F(O, !0),
              onPointerCancel: (O) => F(O, !1),
              children: [
                k ? /* @__PURE__ */ t("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ t("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                r === "loading" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : r === "done" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ t(be, { size: 24 }) }) : /* @__PURE__ */ t(Ee, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    x ? /* @__PURE__ */ t(
      _t,
      {
        label: e,
        caption: o("slide.confirmCaption"),
        value: o("slide.confirmValue"),
        onPress: E,
        onDismiss: () => w(!1)
      }
    ) : null
  ] });
}
const $o = [
  "default",
  "idle",
  "dragging",
  "past-confirm-ratio",
  "hold-filling",
  "loading",
  "done",
  "disabled"
];
function tt({
  label: e,
  caption: n,
  value: a,
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: l = !1,
  optional: d = !1,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = [
    "mds-field",
    "mds-text-field",
    s === "error" ? "mds-text-field--error" : "",
    l ? "mds-text-field--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), g = c ? `${c}-input` : void 0;
  return /* @__PURE__ */ u("span", { ref: p, id: c, style: h, className: f, ...b, children: [
    /* @__PURE__ */ u("label", { className: "mds-text-field-label mds-type-label", htmlFor: g, children: [
      e,
      d ? /* @__PURE__ */ t("span", { className: "mds-text-field-optional mds-type-caption", children: o("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "input",
      {
        id: g,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: l,
        placeholder: i,
        "aria-label": c ? void 0 : e,
        "aria-invalid": s === "error" || void 0,
        onChange: (k) => r?.(k.target.value)
      }
    ),
    n ? /* @__PURE__ */ u("span", { className: s === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      s === "error" ? /* @__PURE__ */ t(st, { size: 14 }) : null,
      n
    ] }) : null
  ] });
}
const Zo = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function Ut({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: l,
  style: d,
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
      style: d,
      className: ["mds-filter-chips", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      ...c,
      children: e.map((p) => /* @__PURE__ */ t(
        Ti,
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
function Ti({
  chip: e,
  selected: n,
  disabled: a,
  onToggle: r
}) {
  const { isPressed: i, pressProps: s } = H({ onPress: () => r(e.value), disabled: a }), l = [
    "mds-filter-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: l,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        n ? /* @__PURE__ */ t(be, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
      ]
    }
  );
}
const Io = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips"
];
function Be({
  children: e,
  label: n,
  trailing: a,
  density: r = "regular",
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const c = [
    "mds-surface",
    r === "list" ? "mds-surface--list" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: d, id: s, style: l, className: c, ...m, children: [
    n || a ? /* @__PURE__ */ u("div", { className: "mds-surface-header", children: [
      n ? /* @__PURE__ */ t("h3", { className: "mds-surface-title", children: n }) : null,
      a ? /* @__PURE__ */ t("div", { className: "mds-surface-action", children: a }) : null
    ] }) : null,
    e
  ] });
}
const Vo = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list"
];
function nt({ children: e, className: n, id: a, style: r, ref: i, ...s }) {
  return /* @__PURE__ */ t(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: ["mds-well", n].filter(Boolean).join(" "),
      ...s,
      children: e
    }
  );
}
const Lo = [
  "default",
  "inSurface"
];
function $i({
  label: e,
  caption: n,
  onPress: a,
  children: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const c = r == null, { isPressed: h, pressProps: p } = H({ onPress: () => a?.(), disabled: c }), b = !c && a !== void 0, f = ["mds-section", i].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("section", { ref: d, id: s, style: l, className: f, ...m, children: [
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
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-label", children: o("button.all") }),
            /* @__PURE__ */ t(Ee, { size: 16, className: "mds-section-see-all-icon" })
          ]
        }
      ) : null
    ] }),
    r
  ] });
}
const Do = [
  "default",
  "withCount",
  "withSeeAll",
  "empty"
], De = 80, Wt = fe.size["dot-signal"] / 2, Zi = fe.border["signal-line"], Ne = Wt + Zi / 2;
function Ii(e, n) {
  const a = e.length, r = Math.min(...e), s = Math.max(...e) - r, l = (c) => a === 1 ? De - Ne : Ne + c / (a - 1) * (De - 2 * Ne), d = (c) => s === 0 ? n / 2 : Ne + (1 - (c - r) / s) * (n - 2 * Ne);
  return { points: e.map((c, h) => `${l(h).toFixed(2)},${d(c).toFixed(2)}`).join(" "), endX: l(a - 1), endY: d(e[a - 1]) };
}
function Gt({
  values: e,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: i,
  fullWidth: s = !1
}) {
  const l = i ?? fe.size["sparkline-height"], d = !r && e.length >= 1 ? Ii(e, l) : null;
  return /* @__PURE__ */ u(
    "svg",
    {
      viewBox: `0 0 ${De} ${l}`,
      width: s ? "100%" : De,
      height: l,
      preserveAspectRatio: s ? "none" : void 0,
      focusable: "false",
      children: [
        d && e.length >= 2 ? /* @__PURE__ */ t(
          "polyline",
          {
            className: n,
            points: d.points,
            vectorEffect: s ? "non-scaling-stroke" : void 0
          }
        ) : null,
        d ? s ? (
          /* The stretched dot: a zero-length path with a round cap and a
             non-scaling stroke keeps its token diameter and its circle shape
             under any preserveAspectRatio="none" stretch. */
          /* @__PURE__ */ t(
            "path",
            {
              className: a,
              d: `M ${d.endX.toFixed(2)} ${d.endY.toFixed(2)} L ${d.endX.toFixed(2)} ${d.endY.toFixed(2)}`,
              strokeWidth: fe.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ t("circle", { className: a, cx: d.endX, cy: d.endY, r: Wt }) : null
      ]
    }
  );
}
function Fo({
  leading: e,
  label: n,
  state: a = !1,
  caption: r,
  value: i,
  trailing: s,
  draft: l,
  tone: d = "start",
  onPress: m,
  disabled: c = !1,
  className: h,
  id: p,
  style: b,
  ref: f,
  ...g
}) {
  const { isPressed: k, pressProps: v } = H({ onPress: () => m?.(), disabled: c }), { hidden: x } = de(), w = l !== void 0, y = i != null && typeof i != "string", A = i === void 0 ? R().missingGlyph : y ? i : x && w ? R().hiddenGlyph : i, P = [
    "mds-tile",
    `mds-tile--${d}`,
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
            Gt,
            {
              values: l,
              hidden: x,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tile-value", children: y ? A : /* @__PURE__ */ t("bdi", { dir: "ltr", children: A }) }),
          s ? /* @__PURE__ */ t("span", { className: "mds-tile-line mds-type-caption", children: s }) : null
        ] })
      ]
    }
  );
}
const Ro = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function Vi(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function Li({ value: e }) {
  const { hidden: n } = de(), r = e === void 0 ? R().missingGlyph : n ? R().hiddenGlyph : null, { whole: i, cents: s } = Vi(e ?? R().missingGlyph), d = (e ?? "").length > 9 ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero";
  return /* @__PURE__ */ t("span", { className: `mds-hero-value ${d}`, children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ t("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ u(Y, { children: [
    /* @__PURE__ */ t("span", { className: "mds-hero-value-whole", children: i }),
    s ? /* @__PURE__ */ t("span", { className: "mds-hero-value-cents", children: s }) : null
  ] }) }) });
}
function Di({ values: e }) {
  const { hidden: n } = de();
  return /* @__PURE__ */ t("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
    Gt,
    {
      values: e,
      hidden: n,
      height: fe.size["hero-sparkline-height"],
      fullWidth: !0,
      lineClassName: "mds-hero-sparkline-line",
      dotClassName: "mds-hero-sparkline-dot"
    }
  ) });
}
function Eo({
  label: e,
  value: n,
  trailing: a,
  direction: r,
  debt: i,
  draft: s,
  onDismiss: l,
  onChange: d,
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
      /* @__PURE__ */ t(hr, { className: "mds-hero-toggle", onChange: d })
    ] }),
    /* @__PURE__ */ u("p", { className: "mds-hero-amount", children: [
      /* @__PURE__ */ u("span", { className: "mds-hero-visual", "aria-hidden": v || void 0, children: [
        /* @__PURE__ */ t(Li, { value: n }),
        a && n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-hero-unit", children: a }) : null
      ] }, v ? "hidden" : "shown"),
      v ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: R().hidden }) : null
    ] }),
    r || i ? (
      /* 1.7 ت2.3: ONE line — the diff, then « · », then the source link
          at the line's end (they used to be two stacked lines with the
          source under the sparkline). */
      /* @__PURE__ */ u("p", { className: "mds-hero-line", children: [
        r ? /* @__PURE__ */ t("span", { className: "mds-hero-diff", children: r }) : null,
        r && i ? /* @__PURE__ */ t("span", { className: "mds-hero-line-sep", "aria-hidden": "true", children: "·" }) : null,
        i ? /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: ["mds-hero-source", f ? "mds-hero-source--pressed" : ""].filter(Boolean).join(" "),
            "data-ds-exempt": "",
            ...g,
            children: i
          }
        ) : null
      ] })
    ) : null,
    s ? /* @__PURE__ */ t(Di, { values: s }) : null
  ] });
}
const Oo = [
  "default",
  "withCents",
  "missing",
  "longNumber",
  "noDiff",
  "withSparkline"
];
function zo({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: i,
  state: s,
  href: l,
  children: d,
  onPress: m,
  disabled: c = !1,
  className: h,
  id: p,
  style: b,
  ref: f,
  ...g
}) {
  const { isPressed: k, pressProps: v } = H({ onPress: () => m?.(), disabled: c }), x = m !== void 0 || l !== void 0, w = d != null, y = l ? "a" : x ? "button" : "div", A = [
    "mds-object-card",
    k ? "mds-object-card--pressed" : "",
    c ? "mds-object-card--disabled" : "",
    w ? "mds-object-card--with-action" : "",
    x ? "" : "mds-object-card--passive",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: f, id: p, style: b, className: ["mds-object-card-wrap", c ? "mds-object-card-wrap--disabled" : "", h].filter(Boolean).join(" "), ...g, children: [
    /* @__PURE__ */ u(
      y,
      {
        className: A,
        href: l,
        type: y === "button" ? "button" : void 0,
        disabled: y === "button" ? c : void 0,
        ...x ? v : {},
        children: [
          /* @__PURE__ */ u("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ t(q, { size: "lg", tone: n, value: typeof e == "string" ? e : a, children: typeof e == "string" ? void 0 : e }),
            s ? /* @__PURE__ */ t("span", { className: "mds-object-card-state", children: s }) : null
          ] }),
          /* @__PURE__ */ u("span", { className: "mds-object-card-body", children: [
            /* @__PURE__ */ t("span", { className: "mds-object-card-title", children: a }),
            r ? /* @__PURE__ */ t("span", { className: "mds-object-card-caption mds-type-caption", children: r }) : null,
            i !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-object-card-value mds-type-amount-row", children: typeof i == "string" ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: i }) : (
              /* A Money node renders itself (its own isolation, sign,
                 unit and hidden-amounts behaviour) — never re-wrapped. */
              i
            ) }) : null
          ] })
        ]
      }
    ),
    w ? /* @__PURE__ */ t("span", { className: "mds-object-card-action", children: d }) : null
  ] });
}
const qo = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function Fi(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function Ri({
  label: e,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: i,
  debt: s,
  onDismiss: l,
  loading: d = !1,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const { isPressed: f, pressProps: g } = H({ onPress: () => l?.() }), { hidden: k } = de(), v = k && a !== void 0 && a !== null && !d, { whole: x, cents: w } = Fi(v ? "—" : a ?? "—"), y = ["mds-metric", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: p, id: c, style: h, className: y, ...b, children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-label mds-type-label", children: e }),
    /* @__PURE__ */ t("p", { className: "mds-metric-amount", children: d ? /* @__PURE__ */ t("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : v ? /* @__PURE__ */ u(Y, { children: [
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
            /* @__PURE__ */ t("bdi", { dir: "ltr", children: /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: R().hiddenGlyph }) }),
            r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: R().hidden })
    ] }) : /* @__PURE__ */ u(Y, { children: [
      /* @__PURE__ */ t(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          children: /* @__PURE__ */ u("bdi", { dir: "ltr", children: [
            /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: x }),
            w ? /* @__PURE__ */ t("span", { className: "mds-metric-value-cents", children: w }) : null
          ] })
        }
      ),
      r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
    ] }) }),
    i && !d ? /* @__PURE__ */ t("p", { className: "mds-metric-diff", children: i }) : null,
    s && !d ? /* @__PURE__ */ t(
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
const Yo = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function _o({ size: e, ...n }) {
  return /* @__PURE__ */ t(Ri, { ...n, size: "sm", className: ["mds-metric-small", n.className].filter(Boolean).join(" ") });
}
const Uo = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function Wo({
  selected: e = !1,
  onPress: n,
  onLongPress: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const { isPressed: m, pressProps: c } = H({ onPress: n, onLongPress: a }), h = o(e ? "sr.askUnread" : "sr.ask"), p = ["mds-ask-button", m ? "mds-ask-button--pressed" : "", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: l,
      id: i,
      style: s,
      type: "button",
      className: p,
      "aria-label": h,
      ...d,
      ...c,
      children: [
        /* @__PURE__ */ t(yn, { size: 28 }),
        e ? /* @__PURE__ */ t("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const Go = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "longPressRecording"
];
function Qo({
  value: e = 0,
  label: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const { isPressed: m, pressProps: c } = H({ onPress: a }), h = rt(e, Bt.unread), p = n ?? (e > 0 ? o("sr.notificationsCount", { counted: h }) : o("sr.notifications")), b = [
    "mds-notifications-button",
    m ? "mds-notifications-button--pressed" : "",
    e > 0 ? "mds-notifications-button--unread" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: l,
      id: i,
      style: s,
      type: "button",
      className: b,
      "aria-label": p,
      ...d,
      ...c,
      children: [
        /* @__PURE__ */ t(Mn, {}),
        e > 0 ? /* @__PURE__ */ t("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const Xo = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
];
function Ko({
  label: e,
  caption: n,
  locked: a = !1,
  onPress: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const { isPressed: c, pressProps: h } = H({ onPress: r }), p = [
    "mds-project-switcher",
    c ? "mds-project-switcher--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: d,
      id: s,
      style: l,
      type: "button",
      className: p,
      ...m,
      ...h,
      children: [
        /* @__PURE__ */ t(q, { size: "sm", variant: "canvas", value: e }),
        /* @__PURE__ */ u("span", { className: "mds-project-switcher-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-project-switcher-name mds-type-body-strong", children: e }),
          n ? /* @__PURE__ */ t("span", { className: "mds-project-switcher-role", children: n }) : null
        ] }),
        a ? null : /* @__PURE__ */ t(Ct, { className: "mds-project-switcher-caret" })
      ]
    }
  );
}
const Jo = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret"
];
function ed({
  leading: e,
  trailing: n,
  caption: a = !1,
  label: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  children: m,
  ...c
}) {
  const h = [
    "mds-context-bar",
    a ? "mds-context-bar--scrolled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      id: s,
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
const td = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled"
];
function nd({
  label: e,
  selected: n = !1,
  leading: a,
  onPress: r,
  className: i,
  ref: s,
  ...l
}) {
  const { isPressed: d, pressProps: m } = H({ onPress: r }), c = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    d ? "mds-tab--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: s,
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
function ad({
  children: e,
  value: n,
  onChange: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = Kt.toArray(e), c = m.some(
    (p) => p && typeof p == "object" && "props" in p && p.props.selected !== void 0
  ), h = n ?? 0;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: ["mds-tab-bar", r].filter(Boolean).join(" "),
      role: "tablist",
      ...d,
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
const rd = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function id({
  label: e,
  leading: n,
  caption: a = !1,
  trailing: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const c = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("header", { ref: d, id: s, style: l, className: c, ...m, children: [
    n,
    /* @__PURE__ */ t("h1", { className: "mds-page-header-title", children: e }),
    r ? /* @__PURE__ */ t("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const sd = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], Ei = {
  draft: o("saveState.draft"),
  sending: o("saveState.sending"),
  saved: o("saveState.saved"),
  failed: o("saveState.failed")
};
function od({
  saveState: e,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const l = Ht(e === "sending"), d = [
    "mds-save-state",
    `mds-save-state--${e}`,
    e === "sending" && !l ? "mds-save-state--pending-delay" : "",
    n
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "span",
    {
      ref: i,
      id: a,
      style: r,
      className: d,
      role: e === "failed" ? "alert" : void 0,
      "aria-busy": e === "sending" || void 0,
      ...s,
      children: [
        e === "draft" ? /* @__PURE__ */ t(ea, { size: 14 }) : e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ t($t, { size: 14 }) }) : e === "failed" ? /* @__PURE__ */ t(st, { size: 14 }) : null,
        /* @__PURE__ */ t("span", { className: "mds-save-state-text", children: Ei[e] }),
        e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: o("sr.saveSaved") }) : null,
        e === "failed" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: o("sr.saveFailed") }) : null
      ]
    }
  );
}
const dd = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function ld({
  label: e,
  trailing: n,
  onDismiss: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = L(null), c = L(0), h = L(0), p = n ? 5e3 : 3e3;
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
      id: i,
      style: s,
      className: ["mds-toast", r].filter(Boolean).join(" "),
      role: "status",
      onFocus: b,
      onBlur: f,
      ...d,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-toast-text", children: e }),
        n ? /* @__PURE__ */ t("span", { className: "mds-toast-action", children: n }) : null
      ]
    }
  );
}
const cd = ["default", "withAction", "focusedPaused"], Oi = {
  offline: ra,
  locked: sa,
  info: da
};
function md({
  tone: e,
  label: n,
  trailing: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = Oi[e];
  return /* @__PURE__ */ u(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: ["mds-inline-banner", `mds-inline-banner--${e}`, r].filter(Boolean).join(" "),
      role: "status",
      ...d,
      children: [
        /* @__PURE__ */ t(m, {}),
        /* @__PURE__ */ t("span", { className: "mds-inline-banner-text", children: n }),
        a ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: a }) : null
      ]
    }
  );
}
const ud = ["offline", "locked", "info", "withAction"];
function hd({
  label: e,
  caption: n,
  value: a,
  direction: r,
  draft: i = !1,
  time: s,
  onPress: l,
  onLongPress: d,
  state: m = "idle",
  disabled: c = !1,
  trailing: h,
  className: p,
  id: b,
  style: f,
  ref: g,
  ...k
}) {
  const { isPressed: v, pressProps: x } = H({ onPress: l, onLongPress: d, disabled: c });
  if (m === "loading")
    return /* @__PURE__ */ u("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: b, style: f, ref: g, children: [
      /* @__PURE__ */ t(q, { children: /* @__PURE__ */ t(M, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-movement-row-text", children: [
        /* @__PURE__ */ t(M, { variant: "body" }),
        /* @__PURE__ */ t(M, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-movement-row-end", children: /* @__PURE__ */ t(M, { variant: "caption" }) })
    ] });
  const w = [
    "mds-movement-row",
    "mds-object-row",
    v ? "mds-object-row--pressed" : "",
    c ? "mds-object-row--disabled" : "",
    "mds-movement-row--" + r,
    p
  ].filter(Boolean).join(" "), y = [
    o(r === "out" ? "sr.movementRowOut" : "sr.movementRowIn"),
    e,
    n,
    a == null ? o("money.ariaMissing") : "",
    i ? o("state.draft") : s ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "button",
    {
      ref: g,
      id: b,
      style: f,
      type: "button",
      className: w,
      disabled: c,
      "aria-label": y,
      "data-ds-check": "movement-row",
      ...x,
      ...k,
      children: [
        /* @__PURE__ */ t(q, { children: r === "in" ? /* @__PURE__ */ t(_a, { size: 24 }) : /* @__PURE__ */ t(Wa, { size: 24 }) }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: e }),
          n ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
        ] }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(te, { value: a, flow: r }) }),
          /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: i ? /* @__PURE__ */ t(ne, { tone: "waiting", label: o("state.draft") }) : h ?? s })
        ] })
      ]
    }
  );
}
const pd = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function fd({
  from: e,
  to: n,
  caption: a,
  value: r,
  time: i,
  onPress: s,
  onLongPress: l,
  state: d = "idle",
  disabled: m = !1,
  className: c,
  id: h,
  style: p,
  ref: b,
  ...f
}) {
  const { isPressed: g, pressProps: k } = H({ onPress: s, onLongPress: l, disabled: m });
  if (d === "loading")
    return /* @__PURE__ */ u("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: h, style: p, ref: b, children: [
      /* @__PURE__ */ t(q, { children: /* @__PURE__ */ t(M, { variant: "mark" }) }),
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
    o("sr.transferFrom", { from: e, to: n }),
    a,
    r == null ? o("money.ariaMissing") : "",
    i ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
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
        /* @__PURE__ */ t(q, { children: /* @__PURE__ */ t(wa, { size: 24 }) }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ u("span", { className: "mds-transfer-row-route", children: [
            e,
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: o("transfer.arrow") }),
            n
          ] }) }),
          a ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(te, { value: r, flow: "transfer" }) }),
          i ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: i }) : null
        ] })
      ]
    }
  );
}
const bd = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], zi = {
  cash: ba,
  bank: ka,
  wallet: xa
};
function gd({
  label: e,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: i = !1,
  onPress: s,
  state: l = "idle",
  className: d,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const { hidden: b } = de(), f = l === "loading", g = zi[n], { isPressed: k, pressProps: v } = H({ onPress: s, disabled: f }), x = [
    e,
    o("fund.balanceWord"),
    i ? o("sr.fundHasDraft") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), w = [
    "mds-card-shell",
    "mds-fund-card",
    k ? "mds-card-shell--pressed" : "",
    f ? "mds-fund-card--loading" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: h,
      type: "button",
      id: m,
      style: c,
      className: w,
      "aria-label": x,
      disabled: f,
      "data-ds-check": "fund-card",
      ...v,
      ...p,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ t(q, { size: "sm", children: /* @__PURE__ */ t(g, { size: 16 }) }),
          /* @__PURE__ */ t("span", { className: "mds-fund-card-name mds-type-body-strong", children: e }),
          i ? /* @__PURE__ */ t("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-fund-card-balance", children: f ? /* @__PURE__ */ u(Y, { children: [
          /* @__PURE__ */ t(M, { variant: "hero" }),
          /* @__PURE__ */ t(M, { variant: "caption" })
        ] }) : b ? /* @__PURE__ */ t(te, { value: a, size: "lg" }) : /* @__PURE__ */ u(Y, { children: [
          /* @__PURE__ */ t(te, { value: a, size: "lg" }),
          r ? /* @__PURE__ */ t("span", { className: "mds-fund-card-last mds-type-caption", children: r }) : null
        ] }) })
      ]
    }
  );
}
const kd = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function wt(e) {
  if (e == null) return null;
  const n = String(e).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function qi({
  value: e,
  total: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const { hidden: m } = de(), c = m && a !== "loading", h = a === "loading", p = wt(e), b = wt(n), f = b !== null && b > 0 && p !== null && p >= 0, g = f ? Math.min(p, b) : 0, k = f ? b : 1, v = Math.round(g / k * 1e3) / 10, x = Math.max(k - g, 0), w = [
    "mds-payment-progress",
    c ? "mds-payment-progress--hidden" : "",
    h ? "mds-payment-progress--loading" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: w,
      role: c || h ? void 0 : "progressbar",
      "aria-label": o("sr.debtProgress", {
        paid: Q(e, { texts: R() }).aria,
        total: Q(n, { texts: R() }).aria
      }),
      "aria-valuenow": c || h ? void 0 : v,
      "aria-valuemin": c || h ? void 0 : 0,
      "aria-valuemax": c || h ? void 0 : 100,
      "aria-busy": h || void 0,
      ...d,
      children: c ? /* @__PURE__ */ t("span", { className: "mds-payment-progress-hidden mds-type-caption", children: R().hidden }) : /* @__PURE__ */ u(Y, { children: [
        /* @__PURE__ */ t("span", { className: "mds-payment-progress-track", children: /* @__PURE__ */ t(
          "span",
          {
            className: "mds-payment-progress-fill",
            style: { "--mds-payment-progress-share": `${v}%` }
          }
        ) }),
        /* @__PURE__ */ u("span", { className: "mds-payment-progress-line", children: [
          o("payment.paid"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(te, { value: g / 1e3 }) }),
          " · ",
          o("payment.remaining"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(te, { value: x / 1e3 }) })
        ] })
      ] })
    }
  );
}
const vd = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function xd({
  label: e,
  value: n,
  debt: a,
  caption: r,
  paid: i,
  total: s,
  tone: l,
  markTone: d,
  action: m,
  onPress: c,
  state: h = "idle",
  className: p,
  id: b,
  style: f,
  ref: g,
  ...k
}) {
  const { hidden: v } = de(), x = h === "loading", { isPressed: w, pressProps: y } = H({ onPress: c, disabled: x }), A = a === "owed-to-you" ? "forYou" : "againstYou";
  if (x)
    return /* @__PURE__ */ t("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: b, style: f, ref: g, children: /* @__PURE__ */ u("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ t(q, { children: /* @__PURE__ */ t(M, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ t(M, { variant: "body" }),
        /* @__PURE__ */ t(M, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ t(M, { variant: "caption" }) })
    ] }) });
  const P = [
    e,
    Q(n, { debt: A, texts: R() }).aria,
    r,
    i !== void 0 && s !== void 0 ? o("sr.debtProgress", {
      paid: Q(i, { texts: R() }).aria,
      total: Q(s, { texts: R() }).aria
    }) : "",
    l === "overdue" ? o("debt.overdue") : "",
    l === "done" ? o("debt.settled") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), S = [
    "mds-card-shell",
    "mds-debt-card",
    w ? "mds-card-shell--pressed" : "",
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
      ...y,
      ...k,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-debt-card-head", children: [
          /* @__PURE__ */ t(q, { tone: d, value: e }),
          /* @__PURE__ */ u("span", { className: "mds-debt-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-type-body-strong", children: e }),
            r ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: r }) : null
          ] }),
          /* @__PURE__ */ u("span", { className: "mds-debt-card-end", children: [
            /* @__PURE__ */ t("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ t(te, { value: n, debt: A }) }),
            l === "overdue" ? /* @__PURE__ */ t(ne, { tone: "waiting", label: o("debt.overdue") }) : null,
            l === "done" ? /* @__PURE__ */ t(ne, { tone: "done", label: o("debt.settled") }) : null
          ] })
        ] }),
        !v && i !== void 0 && s !== void 0 && l !== "done" ? /* @__PURE__ */ t("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ t(qi, { value: i, total: s }) }) : null,
        l !== "done" && m ? /* @__PURE__ */ t("span", { className: "mds-debt-card-action", children: m }) : null
      ]
    }
  );
}
const yd = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function Nt({
  label: e,
  counted: n,
  value: a,
  loading: r
}) {
  return /* @__PURE__ */ u("span", { className: "mds-debt-summary-col", children: [
    /* @__PURE__ */ t("span", { className: "mds-debt-summary-label mds-type-label", children: e }),
    r ? /* @__PURE__ */ t(M, { variant: "hero" }) : /* @__PURE__ */ t(te, { value: a, size: "lg" }),
    r ? /* @__PURE__ */ t(M, { variant: "caption" }) : /* @__PURE__ */ t("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function wd({
  forYou: e,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = a === "loading", c = [
    o("debt.forYou"),
    Q(e.value, { texts: R() }).aria,
    e.counted
  ].join(" "), h = [
    o("debt.againstYou"),
    Q(n.value, { texts: R() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: ["mds-debt-summary", m ? "mds-debt-summary--loading" : "", r].filter(Boolean).join(" "),
      role: "group",
      "aria-label": `${c}. ${h}.`,
      "data-ds-check": "debt-summary",
      ...d,
      children: [
        /* @__PURE__ */ t(Nt, { label: o("debt.forYou"), counted: e.counted, value: e.value, loading: m }),
        /* @__PURE__ */ t(Nt, { label: o("debt.againstYou"), counted: n.counted, value: n.value, loading: m })
      ]
    }
  );
}
const Nd = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function Yi(e) {
  return o(`badge.${e}`);
}
function Ad({
  label: e,
  caption: n,
  value: a,
  time: r,
  tone: i,
  badge: s,
  cancelled: l = !1,
  action: d,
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
      /* @__PURE__ */ t(q, { children: /* @__PURE__ */ t(M, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ t(M, { variant: "body" }),
        /* @__PURE__ */ t(M, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-order-card-head", children: /* @__PURE__ */ t(M, { variant: "caption" }) })
    ] }) });
  const w = [
    e,
    n,
    a != null ? Q(a, { texts: R() }).aria : "",
    r,
    s ? s.props.label ?? "" : i ? Yi(i) : "",
    l ? o("badge.cancelled") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), y = [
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
      className: y,
      "aria-label": w,
      "data-ds-check": "order-card",
      ...x,
      ...g,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-order-card-head", children: [
          /* @__PURE__ */ t(q, { value: e }),
          /* @__PURE__ */ u("span", { className: "mds-order-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-order-card-title mds-type-body-strong", children: e }),
            n ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
          ] }),
          a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ t(te, { value: a }) }) : null
        ] }),
        r || i || s ? /* @__PURE__ */ u("span", { className: "mds-order-card-time", children: [
          /* @__PURE__ */ t("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(ot, { size: 16 }) }),
          /* @__PURE__ */ t("span", { children: r }),
          s ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: s }) : i ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ t(ne, { tone: i }) }) : null
        ] }) : null,
        !l && d ? /* @__PURE__ */ t("span", { className: "mds-order-card-action", children: d }) : null
      ]
    }
  );
}
const Sd = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function _i(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function Ui(e, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], i = n < 3 ? e - 1 : e;
  return (i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + r[n - 1] + a) % 7;
}
function Pd({
  items: e,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: i,
  state: s = "idle",
  className: l,
  id: d,
  style: m,
  ref: c,
  ...h
}) {
  const p = s === "loading";
  return /* @__PURE__ */ t(
    "div",
    {
      ref: c,
      id: d,
      style: m,
      role: "radiogroup",
      className: ["mds-week-strip", l].filter(Boolean).join(" "),
      "data-ds-check": "week-strip",
      ...h,
      children: e.map((b) => {
        const f = _i(b.date);
        if (!f) return null;
        const g = Ui(f.y, f.m, f.d), k = n === b.date, v = a === b.date, x = b.items ?? 0, w = o(`day.${g}`) ?? String(g), y = o(`month.${f.m}`) ?? String(f.m), A = [
          `${w} ${f.d} ${y}`,
          v ? o("sr.weekStripToday") : "",
          x > 0 ? o("sr.weekStripItems", { counted: x }) : ""
        ].filter(Boolean).join(o("sr.listSeparator"));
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
            onClick: () => i?.(b.date),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-week-strip-name mds-type-micro", children: w }),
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
const Bd = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function Wi(e) {
  const n = `badge.${e}`;
  return o(n);
}
const ye = 64;
function Gi(e) {
  return dn({ h: e, m: 0 });
}
function jd({
  items: e,
  min: n = 8,
  max: a = 20,
  now: r,
  state: i = "idle",
  className: s,
  id: l,
  style: d,
  ref: m,
  ...c
}) {
  const h = i === "loading", p = Array.from({ length: Math.max(0, a - n) }, (k, v) => n + v), b = (k) => (k / 60 - n) * ye;
  if (!h && e.length === 0)
    return /* @__PURE__ */ t(ze, { label: o("agenda.emptyDay") });
  const f = [...e].sort((k, v) => k.hour * 60 + (k.startMinutes ?? 0) - (v.hour * 60 + (v.startMinutes ?? 0))), g = [];
  return f.forEach((k, v) => {
    const x = k.hour * 60 + (k.startMinutes ?? 0), w = k.minutes ? x + k.minutes : x, y = g.find((A) => x < A.end && w > A.start);
    y ? (y.items.push(v), y.end = Math.max(y.end, w)) : g.push({ start: x, end: w, items: [v] });
  }), /* @__PURE__ */ u(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-day-timeline", h ? "mds-day-timeline--loading" : "", s].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...c,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: p.map((k) => /* @__PURE__ */ t("div", { className: "mds-day-timeline-hour", children: Gi(k) }, k)) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": o("sr.timelineItems"),
            style: { height: p.length * ye },
            children: h ? /* @__PURE__ */ t("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: ye, insetInline: 0, height: ye * 1.5 }, children: /* @__PURE__ */ t(M, { variant: "body" }) }) : /* @__PURE__ */ u(Y, { children: [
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
                      height: Math.max(k.end - k.start, 0) * (ye / 60)
                    },
                    children: k.items.map((x, w) => {
                      const y = f[x], A = y.hour * 60 + (y.startMinutes ?? 0), P = y.minutes ? A + y.minutes : A, S = [
                        y.time,
                        y.label,
                        y.tone && y.tone !== "neutral" ? Wi(y.tone) : ""
                      ].filter(Boolean).join(o("sr.listSeparator"));
                      return y.minutes ? /* @__PURE__ */ u(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": S,
                          className: [
                            "mds-day-timeline-block",
                            `mds-day-timeline-block--${y.tone ?? "neutral"}`
                          ].join(" "),
                          style: {
                            /* Inside the lane each block takes its horizontal
                               share and sits at ITS start (lane-relative top);
                               m24 passes because siblings in one horizontal
                               band are same-duration only when the app says so
                               — mixed heights here are the data, not the row. */
                            top: b(A) - b(k.start),
                            insetInlineStart: `${w * v}%`,
                            width: `calc(${v}% - ${w === 0 ? 0 : 4}px)`,
                            height: Math.max((P - A) * (ye / 60), 32)
                          },
                          onClick: () => y.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-title", children: y.label }),
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-time", children: y.time })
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
                            insetInlineStart: `${w * v}%`,
                            maxWidth: `${v}%`
                          },
                          onClick: () => y.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-moment-dot", "aria-hidden": "true" }),
                            /* @__PURE__ */ u("span", { className: "mds-day-timeline-moment-chip", children: [
                              y.time ? `${y.time} · ` : "",
                              y.label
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
const Md = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function Hd({
  items: e,
  state: n = "idle",
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = n === "loading", m = e.filter((c) => c.rows.length > 0);
  return d ? /* @__PURE__ */ t("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: r, style: i, ref: s, ...l, children: [0, 1].map((c) => /* @__PURE__ */ u("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(M, { variant: "caption" }) }),
    /* @__PURE__ */ u(Be, { children: [
      /* @__PURE__ */ t(xe, { label: "…", leading: /* @__PURE__ */ t(M, { variant: "mark" }), value: /* @__PURE__ */ t(M, { variant: "caption" }) }),
      /* @__PURE__ */ t(xe, { label: "…", leading: /* @__PURE__ */ t(M, { variant: "mark" }), value: /* @__PURE__ */ t(M, { variant: "caption" }) })
    ] })
  ] }, c)) }) : m.length === 0 ? /* @__PURE__ */ t(ze, { label: o("agenda.emptyAll") }) : /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-agenda-list", a].filter(Boolean).join(" "),
      "data-ds-check": "agenda-list",
      ...l,
      children: m.map((c) => /* @__PURE__ */ u("div", { className: "mds-agenda-list-group", children: [
        /* @__PURE__ */ u("h4", { className: "mds-agenda-list-heading", children: [
          /* @__PURE__ */ t("span", { children: c.label }),
          /* @__PURE__ */ u("span", { className: "mds-agenda-list-count", children: [
            o("sr.listSeparator"),
            c.rows.length
          ] })
        ] }),
        /* @__PURE__ */ t(Be, { children: c.rows.map((h) => /* @__PURE__ */ t(
          xe,
          {
            label: h.label,
            caption: h.caption,
            value: /* @__PURE__ */ t("bdi", { dir: "ltr", children: h.time }),
            trailing: h.badge ?? (h.tone ? /* @__PURE__ */ t(ne, { tone: h.tone }) : void 0),
            onPress: h.onPress
          },
          `${h.label}-${h.time}`
        )) })
      ] }, c.label))
    }
  );
}
const Cd = [
  "multiDay",
  "singleDay",
  "empty",
  "loading"
];
function Td({
  items: e,
  value: n,
  step: a,
  onChange: r,
  state: i = "idle",
  className: s,
  id: l,
  style: d,
  ref: m,
  ...c
}) {
  const h = i === "loading", p = e.some((b) => b.slots.length > 0);
  return !h && !p ? /* @__PURE__ */ t(ze, { label: o("slot.empty") }) : /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-slot-picker", s].filter(Boolean).join(" "),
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
              "aria-label": g ? `${f} ${o("sr.slotUnavailable")}` : f,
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
const $d = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
];
function Qi({
  items: e,
  value: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = Math.max(0, Math.min(n, e.length - 1)), m = e[d]?.label ?? "", c = [
    o("sr.statusTrackStages"),
    o("sr.statusTrackStep", { n: d + 1, m: e.length }),
    m
  ].join(o("sr.listSeparator"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      role: "group",
      "aria-label": c,
      className: ["mds-status-track", a].filter(Boolean).join(" "),
      "data-ds-check": "status-track",
      ...l,
      children: /* @__PURE__ */ t("div", { className: "mds-status-track-row", "aria-hidden": "true", children: e.map((h, p) => {
        const b = p === d ? "current" : p < d ? "done" : "", f = p === d && h.tone === "problem";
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
const Zd = ["early", "mid", "last", "problem"];
function Xi(e) {
  const n = `badge.${e}`;
  return o(n);
}
function Id({
  label: e,
  caption: n,
  time: a,
  tone: r,
  badge: i,
  driver: s,
  action: l,
  onPress: d,
  state: m = "idle",
  className: c,
  id: h,
  style: p,
  ref: b,
  ...f
}) {
  const g = m === "loading", { isPressed: k, pressProps: v } = H({ onPress: d, disabled: g });
  if (g)
    return /* @__PURE__ */ t("div", { className: "mds-card-shell mds-delivery-request-card mds-delivery-request-card--loading", "aria-busy": "true", id: h, style: p, ref: b, children: /* @__PURE__ */ u("span", { className: "mds-delivery-request-card-head", children: [
      /* @__PURE__ */ t(q, { children: /* @__PURE__ */ t(M, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(M, { variant: "body" }),
        /* @__PURE__ */ t(M, { variant: "caption" })
      ] })
    ] }) });
  const x = [
    `${o("delivery.to")} ${e}`,
    n,
    a,
    i ? i.props.label ?? "" : "",
    r && r !== "neutral" ? Xi(r) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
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
          s ? /* @__PURE__ */ t(q, { value: s }) : /* @__PURE__ */ t(q, { children: /* @__PURE__ */ t("span", { className: "mds-delivery-request-card-nav", "aria-hidden": "true", children: /* @__PURE__ */ t(Pn, { size: 24 }) }) }),
          /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-type-body-strong", children: `${o("delivery.to")} ${e}` }),
            n ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: n }) : null
          ] }),
          i || (r ? /* @__PURE__ */ t(ne, { tone: r }) : null)
        ] }),
        a ? /* @__PURE__ */ u("span", { className: "mds-delivery-request-card-time", children: [
          /* @__PURE__ */ t("span", { className: "mds-delivery-request-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(ot, { size: 16 }) }),
          /* @__PURE__ */ t("span", { children: a })
        ] }) : null,
        l ? /* @__PURE__ */ t("span", { className: "mds-delivery-request-card-action", children: l }) : null
      ]
    }
  );
}
const Vd = [
  "needsDecision",
  "assigned",
  "plain",
  "loading"
];
function Ld({
  label: e,
  caption: n,
  value: a,
  inList: r = !0,
  result: i,
  accept: s,
  reject: l,
  state: d = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = d === "rejected", g = d === "accepting", k = d === "loading", v = [
    o("quote.offerFrom", { label: e }),
    o("quote.approved"),
    Q(a, { texts: R() }).aria,
    o("quote.resultSentence"),
    f ? o("quote.rejected") : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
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
          /* @__PURE__ */ t(q, { tone: "done", value: e }),
          /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-quote-card-title mds-type-body-strong", children: e }),
            n ? /* @__PURE__ */ t("span", { className: "mds-quote-card-caption mds-type-caption", children: n }) : null,
            f ? /* @__PURE__ */ t(ne, { tone: "neutral", label: o("quote.rejected") }) : null
          ] })
        ] }),
        /* @__PURE__ */ u("span", { className: "mds-quote-card-price", children: [
          /* @__PURE__ */ t(te, { value: a, size: "lg" }),
          /* @__PURE__ */ t("span", { className: "mds-quote-card-result mds-type-caption", children: i ?? o("quote.resultSentence") })
        ] }),
        r && !f ? /* @__PURE__ */ u("span", { className: "mds-quote-card-actions", children: [
          /* @__PURE__ */ t("span", { "aria-hidden": g || void 0, className: g ? "mds-quote-card--await" : "", children: s }),
          l
        ] }) : null
      ]
    }
  );
}
const Dd = ["inList", "inSheet", "accepting", "rejected"];
function Ki({ className: e, ...n }) {
  return /* @__PURE__ */ t(
    Qi,
    {
      className: ["mds-job-track", e].filter(Boolean).join(" "),
      "data-ds-check": "job-track",
      ...n
    }
  );
}
const Fd = ["running", "problem"];
function Rd({
  label: e,
  items: n,
  audience: a = "owner",
  accept: r,
  reject: i,
  result: s,
  decided: l,
  state: d = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = d === "loading", g = e ?? o("issue.title"), k = [
    g,
    ...n.map((v) => `${v.key}: ${v.value}`),
    a === "driver" ? o("issue.awaitingOwner") : ""
  ].join(o("sr.listSeparator") + " ");
  return /* @__PURE__ */ t(
    Be,
    {
      ref: p,
      id: c,
      style: h,
      role: "group",
      "aria-label": k,
      className: ["mds-issue-proposal-card", f ? "mds-issue-proposal-card--loading" : "", m].filter(Boolean).join(" "),
      "data-ds-check": "issue-proposal-card",
      ...b,
      children: f ? /* @__PURE__ */ u(Y, { children: [
        /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(M, { variant: "body" }) }),
        /* @__PURE__ */ u(nt, { children: [
          /* @__PURE__ */ t(M, { variant: "body" }),
          /* @__PURE__ */ t(M, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ u(Y, { children: [
        /* @__PURE__ */ u("span", { className: "mds-issue-proposal-card-header", children: [
          /* @__PURE__ */ t("span", { className: "mds-issue-proposal-card-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Pa, { size: 20 }) }),
          /* @__PURE__ */ t("span", { children: g })
        ] }),
        /* @__PURE__ */ t(nt, { children: /* @__PURE__ */ t("dl", { className: "mds-issue-proposal-card-list", children: n.map((v) => /* @__PURE__ */ u("div", { className: "mds-issue-proposal-card-row", children: [
          /* @__PURE__ */ t("dt", { className: "mds-type-caption", children: v.key }),
          /* @__PURE__ */ t("dd", { className: "mds-type-body", children: v.value })
        ] }, v.key)) }) }),
        a === "owner" ? l !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-issue-proposal-card-decided mds-type-label-strong", children: l }) : /* @__PURE__ */ u(Y, { children: [
          /* @__PURE__ */ u("span", { className: "mds-issue-proposal-card-actions", children: [
            r,
            i
          ] }),
          s ? /* @__PURE__ */ t("span", { className: "mds-issue-proposal-card-result mds-type-caption", children: s }) : null
        ] }) : /* @__PURE__ */ t(ne, { tone: "waiting", label: o("issue.awaitingOwner") })
      ] })
    }
  );
}
const Ed = ["owner", "driver", "decided", "loading"];
function Ji(e) {
  return `+962${e.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function es({
  value: e,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: i = !1,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...c
}) {
  const h = Ji(e);
  return i ? /* @__PURE__ */ u(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-contact-bar", "mds-contact-bar--locked", s].filter(Boolean).join(" "),
      "data-ds-check": "contact-bar",
      "aria-label": o("contact.marketNote"),
      ...c,
      children: [
        /* @__PURE__ */ u("div", { className: "mds-contact-bar-row", children: [
          /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" }),
          /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" })
        ] }),
        r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: o("contact.marketNote") }) : null
      ]
    }
  ) : /* @__PURE__ */ u(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: [
        "mds-contact-bar",
        a === "large" ? "mds-contact-bar--large" : "",
        s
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
              "aria-label": o("sr.contactCall", { name: n }),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Qa, { size: 20 }) }),
                o("contact.call")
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
              "aria-label": o("sr.contactWhatsapp", { name: n }),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Ka, { size: 20 }) }),
                o("contact.whatsapp")
              ]
            }
          )
        ] }),
        r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: o("contact.marketNote") }) : null
      ]
    }
  );
}
const Od = ["plain", "market", "driver", "locked"];
function zd({
  mode: e,
  value: n,
  onChange: a,
  error: r,
  readOnly: i = !1,
  density: s = "regular",
  action: l,
  state: d = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = d === "loading", g = !!n, k = [
    o("evidence.title"),
    e === "photo" ? o(g ? "evidence.photoTaken" : "evidence.photoMissing") : "",
    e === "code" ? o(n ? "evidence.entered" : "evidence.codeLabel") : "",
    e === "owner" ? o("evidence.ownerSentence") : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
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
        s === "large" ? "mds-evidence-slot--large" : "",
        f ? "mds-evidence-slot--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "evidence-slot",
      ...b,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-evidence-slot-title", children: o("evidence.title") }),
        f ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-tile", "aria-hidden": "true", children: /* @__PURE__ */ t(M, { variant: "body" }) }) : e === "photo" ? g ? /* @__PURE__ */ u("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: [
          /* @__PURE__ */ t("img", { className: "mds-media-fill", src: n, alt: o("evidence.photoTaken") }),
          i ? null : /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-evidence-slot-redo",
              "aria-label": o("evidence.retake"),
              onClick: () => a?.(""),
              children: /* @__PURE__ */ t(Zt, { size: 20 })
            }
          )
        ] }) : i ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: /* @__PURE__ */ t("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: o("evidence.photoMissing") }) }) : /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "mds-evidence-slot-tile",
            "aria-label": o("evidence.takePhoto"),
            onClick: () => a?.("pending"),
            children: [
              /* @__PURE__ */ t("span", { "aria-hidden": "true", children: /* @__PURE__ */ t(Dt, { size: 24 }) }),
              /* @__PURE__ */ t("span", { children: o("evidence.takePhoto") })
            ]
          }
        ) : e === "code" ? i ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: n ? o("evidence.entered") : "—" }) : /* @__PURE__ */ t(
          tt,
          {
            label: o("evidence.codeLabel"),
            value: n ?? "",
            inputMode: "numeric",
            state: r ? "error" : "idle",
            caption: r,
            onChange: (v) => a?.(v)
          }
        ) : /* @__PURE__ */ u(Y, { children: [
          /* @__PURE__ */ t("span", { className: "mds-evidence-slot-owner mds-type-body", children: o("evidence.ownerSentence") }),
          !i && l ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-action", children: l }) : null
        ] })
      ]
    }
  );
}
const qd = [
  "photoEmpty",
  "photoTaken",
  "code",
  "codeError",
  "owner",
  "readOnly",
  "loading"
];
function At({
  label: e,
  value: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = !!(n && n.trim()), m = d ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(n.trim())}` : null;
  return /* @__PURE__ */ u(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-location-slot", a].filter(Boolean).join(" "),
      "data-ds-check": "location-slot",
      ...l,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-location-slot-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(er, { size: 20 }) }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-location-slot-key mds-type-label", children: e }),
          /* @__PURE__ */ t("span", { className: "mds-location-slot-address", children: d ? n : "—" })
        ] }),
        m ? /* @__PURE__ */ u(
          "a",
          {
            className: "mds-location-slot-link",
            href: m,
            target: "_blank",
            rel: "noreferrer",
            "aria-label": o("sr.openMaps"),
            children: [
              o("location.openMaps"),
              /* @__PURE__ */ t("span", { "aria-hidden": "true", children: /* @__PURE__ */ t(Ee, { size: 16 }) })
            ]
          }
        ) : null
      ]
    }
  );
}
const Yd = ["origin", "destination", "empty"];
function _d({
  label: e,
  origin: n,
  destination: a,
  owner: r,
  phone: i,
  items: s,
  value: l,
  stage: d = "active",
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
        /* @__PURE__ */ t("h3", { className: "mds-driver-job-title", children: `${o("delivery.to")} ${e}` }),
        /* @__PURE__ */ t(At, { label: o("delivery.fromWord"), value: n }),
        /* @__PURE__ */ t(At, { label: o("delivery.to"), value: a }),
        /* @__PURE__ */ t(es, { value: i, label: r, density: "large" }),
        /* @__PURE__ */ t(Ki, { items: s, value: l }),
        d === "awaiting-owner" && p ? /* @__PURE__ */ t("div", { className: "mds-driver-job-action", children: p }) : /* @__PURE__ */ u("div", { className: "mds-driver-job-action", children: [
          d === "quoting" ? h : null,
          d === "active" && m ? m : null,
          c
        ] })
      ]
    }
  );
}
const Ud = [
  "quoting",
  "active",
  "blocked",
  "awaitingOwner",
  "loading"
], ts = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, ns = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function Wd({
  tone: e,
  caption: n,
  children: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = o(ts[e]), c = a ?? (e === "waiting" ? o("driver.pendingSentence") : null);
  return /* @__PURE__ */ u(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      role: "group",
      "aria-label": [m, c ?? "", e === "rejected" ? n ?? "" : ""].filter(Boolean).join(o("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...d,
      children: [
        /* @__PURE__ */ t(ne, { tone: ns[e], label: m }),
        c ? /* @__PURE__ */ t("p", { className: "mds-driver-approval-sentence mds-type-body", children: c }) : null,
        e === "rejected" ? /* @__PURE__ */ t(nt, { children: /* @__PURE__ */ t("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const Gd = ["waiting", "approved", "rejected"];
function Qd({
  label: e,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: i,
  image: s,
  unavailable: l = !1,
  locked: d = !1,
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
  const w = [
    e,
    l ? o("listing.unavailable") : d ? "" : n !== void 0 ? Q(n, { texts: R() }).aria : "",
    l || d || n !== void 0 ? `${a ?? ""}` : "",
    i ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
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
      "aria-label": w,
      "data-ds-check": "listing-card",
      ...x,
      ...g,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-listing-card-figure", children: s ? /* @__PURE__ */ t(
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
        ) : /* @__PURE__ */ t(q, { value: i }) }),
        /* @__PURE__ */ u("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
          l ? /* @__PURE__ */ t(ne, { tone: "neutral", label: o("listing.unavailable") }) : d ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ u("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: o("listing.from") }) : null,
            /* @__PURE__ */ t("span", { className: "mds-number-lg", children: Q(n, { texts: R() }).display }),
            a ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: o("listing.perUnit", { unit: a }) }) : null
          ] }) : null,
          i ? /* @__PURE__ */ u("span", { className: "mds-listing-card-supplier", children: [
            /* @__PURE__ */ t(q, { value: i, size: "sm" }),
            /* @__PURE__ */ t("span", { className: "mds-listing-card-supplier-name mds-type-caption mds-truncate", children: i })
          ] }) : null
        ] })
      ]
    }
  );
}
const Xd = [
  "photo",
  "smallPhoto",
  "noPhoto",
  "tiers",
  "unavailable",
  "locked",
  "loading"
], ie = 1, Xe = 4, $e = 1.5, as = 2, rs = 8, Ze = (e, n, a) => Math.min(a, Math.max(n, e));
function Kd({
  items: e,
  value: n,
  onChange: a,
  mode: r = "inline",
  onDismiss: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...c
}) {
  const h = L(null), p = Math.max(0, Math.min(n ?? 0, e.length - 1)), b = e.length <= 1;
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
    is,
    {
      items: e,
      current: p,
      onChange: a,
      onDismiss: i,
      className: s,
      id: l,
      style: d,
      ref: m,
      ...c
    }
  ) : /* @__PURE__ */ u(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      role: "region",
      "aria-roledescription": o("sr.galleryRegion"),
      className: ["mds-gallery", b ? "mds-gallery--single" : "", s].filter(Boolean).join(" "),
      "data-ds-check": "gallery",
      ...c,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-gallery-strip", ref: h, onScroll: b ? void 0 : f, children: e.map((k, v) => /* @__PURE__ */ t(
          "div",
          {
            className: "mds-gallery-item",
            role: "img",
            "aria-label": o("gallery.imageOf", { current: v + 1, total: e.length }) + (k.caption ? `${o("sr.listSeparator")}${k.caption}` : ""),
            children: /* @__PURE__ */ t("img", { className: "mds-gallery-photo", src: k.value, alt: "", "aria-hidden": "true", loading: "lazy" })
          },
          `${k.value}-${v}`
        )) }),
        b ? null : /* @__PURE__ */ u(Y, { children: [
          /* @__PURE__ */ t("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: e.map((k, v) => /* @__PURE__ */ t(
            "span",
            {
              className: ["mds-gallery-dot", v === p ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
            },
            `${k.value}-dot-${v}`
          )) }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => g(-1), children: o("gallery.prev") }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => g(1), children: o("gallery.next") })
        ] })
      ]
    }
  );
}
function is({
  items: e,
  current: n,
  onChange: a,
  onDismiss: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const [c, h] = N(ie), [p, b] = N({ x: 0, y: 0 }), [f, g] = N("loading"), [k, v] = N(0), [x, w] = N(!1), y = L(null), A = L(null), P = L(/* @__PURE__ */ new Map()), S = L(0), $ = L(ie), B = L(0), Z = L(null);
  _(() => (A.current = document.activeElement, y.current?.focus(), () => {
    const F = A.current;
    F instanceof HTMLElement && F.focus();
  }), []);
  const C = (F) => {
    if (c !== ie) return;
    const V = n + F;
    V >= 0 && V < e.length && (a?.(V), g("loading"));
  }, j = (F) => {
    h((V) => {
      const U = Ze(V * F, ie, Xe);
      return U === ie && b({ x: 0, y: 0 }), U;
    });
  }, I = () => {
    x || (w(!0), window.setTimeout(() => r?.(), 200));
  };
  _(() => {
    const F = (V) => {
      V.key === "Escape" ? (V.stopPropagation(), I()) : V.key === "+" || V.key === "=" ? j($e) : V.key === "-" ? j(1 / $e) : V.key === "ArrowLeft" ? C(1) : V.key === "ArrowRight" && C(-1);
    };
    return window.addEventListener("keydown", F), () => window.removeEventListener("keydown", F);
  }, [c, n]);
  const E = (F) => {
    if (P.current.set(F.pointerId, { x: F.clientX, y: F.clientY }), P.current.size === 2) {
      const [V, U] = Array.from(P.current.values());
      S.current = Math.hypot(V.x - U.x, V.y - U.y), $.current = c, Z.current = null;
    } else
      Z.current = { x: F.clientX, y: F.clientY, zoom: c, pan: p, t: performance.now() };
  }, z = (F) => {
    if (!P.current.has(F.pointerId)) return;
    if (P.current.set(F.pointerId, { x: F.clientX, y: F.clientY }), P.current.size >= 2 && S.current > rs) {
      const [K, ce] = Array.from(P.current.values()), ge = Math.hypot(K.x - ce.x, K.y - ce.y);
      h(Ze($.current * ge / S.current, ie, Xe));
      return;
    }
    const V = Z.current;
    if (!V) return;
    const U = F.clientX - V.x, le = F.clientY - V.y;
    if (V.zoom > ie) {
      const K = (V.zoom - 1) * 160, ce = (V.zoom - 1) * 120;
      b({ x: Ze(V.pan.x + U, -K, K), y: Ze(V.pan.y + le, -ce, ce) });
      return;
    }
    Math.abs(le) > Math.abs(U) && v(Math.max(0, le));
  }, T = (F) => {
    const V = P.current.delete(F.pointerId);
    if (P.current.size > 0) return;
    const U = Z.current;
    if (Z.current = null, !V || !U) return;
    const le = F.clientX - U.x, K = F.clientY - U.y;
    if (U.zoom > ie) return;
    if (Math.abs(K) > Math.abs(le)) {
      const ge = Math.max(1, performance.now() - U.t), qe = K > 0 && K / ge >= 0.6;
      K > 0 && (K > 234 || qe) && I(), v(0);
      return;
    }
    if (Math.abs(le) > 40) {
      C(le > 0 ? 1 : -1);
      return;
    }
    const ce = performance.now();
    if (ce - B.current < 300) {
      const ge = c === ie ? as : ie;
      h(ge), b(ge === ie ? { x: 0, y: 0 } : p), B.current = 0;
    } else
      B.current = ce;
  }, D = e[n], X = k > 0 ? `translateY(${k}px)` : "";
  return /* @__PURE__ */ u(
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
        x ? "mds-gallery-viewer--closing" : "",
        i
      ].filter(Boolean).join(" "),
      "data-ds-sheet-level": "2",
      "data-ds-check": "gallery-viewer",
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-gallery-viewer-bg", "aria-hidden": "true", style: { opacity: 1 - Math.min(k / 600, 0.8) } }),
        /* @__PURE__ */ u("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ t("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${e.length}` }),
          /* @__PURE__ */ t(J, { label: o("gallery.close"), onPress: I, className: "mds-gallery-viewer-close", ref: y, children: /* @__PURE__ */ t(Tt, { size: 20 }) })
        ] }),
        /* @__PURE__ */ u(
          "div",
          {
            className: "mds-gallery-viewer-stage",
            style: { transform: X },
            onPointerDown: E,
            onPointerMove: z,
            onPointerUp: T,
            onPointerCancel: T,
            children: [
              f === "failed" ? /* @__PURE__ */ u("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ t(It, { size: 24 }),
                /* @__PURE__ */ t("span", { className: "mds-type-caption", children: o("gallery.loadFailed") })
              ] }) : /* @__PURE__ */ t(
                "img",
                {
                  className: "mds-gallery-viewer-photo",
                  src: D?.value,
                  alt: o("gallery.imageOf", { current: n + 1, total: e.length }) + (D?.caption ? `${o("sr.listSeparator")}${D.caption}` : ""),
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
            J,
            {
              label: o("gallery.zoomOut"),
              disabled: c <= ie,
              onPress: () => j(1 / $e),
              children: /* @__PURE__ */ t(or, { size: 24 })
            }
          ),
          /* @__PURE__ */ t(
            J,
            {
              label: o("gallery.zoomIn"),
              disabled: c >= Xe,
              onPress: () => j($e),
              children: /* @__PURE__ */ t(ir, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const Jd = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function el({
  items: e,
  locked: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  return n ? /* @__PURE__ */ u(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      "aria-label": o("tier.tableName"),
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
      ref: s,
      id: r,
      style: i,
      className: ["mds-price-tier-table", a].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...l,
      children: [
        /* @__PURE__ */ t("caption", { children: o("tier.tableName") }),
        /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ u("tr", { children: [
          /* @__PURE__ */ t("th", { scope: "col", children: o("tier.from") }),
          /* @__PURE__ */ t("th", { scope: "col", children: o("tier.to") }),
          /* @__PURE__ */ t("th", { scope: "col", children: o("tier.pricePerUnit") })
        ] }) }),
        /* @__PURE__ */ t("tbody", { children: e.map((d, m) => {
          const c = m === e.length - 1;
          return /* @__PURE__ */ u("tr", { children: [
            /* @__PURE__ */ t("td", { children: d.from }),
            /* @__PURE__ */ t("td", { children: c || d.to === void 0 ? o("tier.andAbove") : d.to }),
            /* @__PURE__ */ t("td", { children: Q(d.price, { texts: R() }).display })
          ] }, `${d.from}-${m}`);
        }) })
      ]
    }
  );
}
const tl = ["plain", "locked"];
function St(e) {
  return e === 1 ? o("supplier.oneOffer") : e === 2 ? o("supplier.twoOffers") : e >= 3 && e <= 10 ? o("supplier.offers", { n: e }) : o("supplier.offersMany", { n: e });
}
function nl({
  label: e,
  caption: n,
  items: a,
  approved: r = !1,
  state: i = "idle",
  className: s,
  id: l,
  style: d,
  ref: m,
  ...c
}) {
  const h = i === "loading", p = [
    e,
    r ? o("quote.approved") : "",
    n ?? "",
    a !== void 0 ? St(a) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      "aria-label": p,
      className: ["mds-supplier-header", h ? "mds-supplier-header--loading" : "", s].filter(Boolean).join(" "),
      "data-ds-check": "supplier-header",
      ...c,
      children: h ? /* @__PURE__ */ u(Y, { children: [
        /* @__PURE__ */ t(q, { children: /* @__PURE__ */ t(M, { variant: "mark" }) }),
        /* @__PURE__ */ u("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t(M, { variant: "body" }),
          /* @__PURE__ */ t(M, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ u(Y, { children: [
        /* @__PURE__ */ t(q, { value: e, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ u("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t("h1", { className: "mds-supplier-header-name", children: e }),
          n || a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-caption mds-type-caption", children: [n, a !== void 0 ? St(a) : ""].filter(Boolean).join(` ${o("sr.listSeparator")} `) }) : null
        ] })
      ] })
    }
  );
}
const al = ["plain", "approved", "loading"];
function rl({
  items: e,
  value: n,
  caption: a,
  onDismiss: r,
  onChange: i,
  save: s,
  className: l,
  id: d,
  style: m,
  ref: c,
  ...h
}) {
  const [p, b] = N(n ?? -1), [f, g] = N(a ?? ""), [k, v] = N(!1), x = () => {
    if (p < 0) {
      v(!0);
      return;
    }
    i?.(p, f);
  };
  return /* @__PURE__ */ t(
    oe,
    {
      label: o("report.title"),
      onDismiss: r,
      className: l,
      id: d,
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
            "aria-label": o("report.title"),
            children: e.map((w, y) => /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": p === y,
                className: "mds-report-sheet-reason",
                onClick: () => {
                  b(y), v(!1);
                },
                children: [
                  /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-label mds-type-body", children: w }),
                  p === y ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(be, { size: 20 }) }) : null
                ]
              },
              w
            ))
          }
        ),
        k ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-error mds-type-caption", role: "alert", children: o("report.chooseReason") }) : null,
        /* @__PURE__ */ t(
          He,
          {
            label: o("report.details"),
            caption: o("report.detailsOptional"),
            value: f,
            onChange: g
          }
        ),
        s,
        /* @__PURE__ */ t(
          he,
          {
            label: o("report.send"),
            onPress: x
          }
        )
      ] })
    }
  );
}
const il = ["idle", "chosen", "error"];
function sl({
  editing: e = !1,
  draft: n,
  onDismiss: a,
  onChange: r,
  photos: i,
  tiers: s,
  save: l,
  className: d,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const [b, f] = N(n?.label ?? ""), [g, k] = N(n?.unit ?? ""), [v, x] = N(String(n?.price ?? "")), [w, y] = N(n?.mode ?? "single"), [A, P] = N(n?.available ?? !0), [S, $] = N(n?.caption ?? ""), [B, Z] = N({}), C = L(null), j = () => {
    const I = {};
    if (b.trim() || (I.name = o("editor.nameRequired")), g.trim() || (I.unit = o("editor.unitRequired")), w === "single" && !v.trim() && (I.price = o("editor.priceRequired")), Z(I), Object.keys(I).length > 0) {
      C.current?.focus();
      return;
    }
    r?.({
      label: b.trim(),
      unit: g.trim(),
      mode: w,
      price: w === "single" ? Number(v) : void 0,
      items: n?.items,
      available: A,
      caption: S
    });
  };
  return /* @__PURE__ */ t(
    oe,
    {
      label: o(e ? "editor.editTitle" : "editor.newTitle"),
      onDismiss: a,
      className: d,
      id: m,
      style: c,
      ref: h,
      "data-ds-check": "listing-editor",
      ...p,
      children: /* @__PURE__ */ u("div", { className: "mds-sheet-body", children: [
        i,
        /* @__PURE__ */ t(
          tt,
          {
            label: o("editor.listingName"),
            value: b,
            state: B.name ? "error" : "idle",
            caption: B.name,
            onChange: f
          }
        ),
        /* @__PURE__ */ t(
          tt,
          {
            label: o("editor.unit"),
            value: g,
            placeholder: o("editor.unitHint"),
            state: B.unit ? "error" : "idle",
            caption: B.unit,
            onChange: k
          }
        ),
        /* @__PURE__ */ t(
          lt,
          {
            label: o("editor.priceMode"),
            leading: [
              { value: "single", label: o("editor.singlePrice") },
              { value: "tiers", label: o("editor.tiers") }
            ],
            value: w,
            onChange: (I) => y(I)
          }
        ),
        w === "single" ? /* @__PURE__ */ t(
          xr,
          {
            label: o("editor.pricePerUnit"),
            value: v,
            state: B.price ? "error" : "idle",
            caption: B.price,
            onChange: x
          }
        ) : s,
        /* @__PURE__ */ t(pr, { label: o("editor.available"), selected: A, onChange: P }),
        /* @__PURE__ */ t(
          He,
          {
            label: o("editor.description"),
            caption: o("report.detailsOptional"),
            value: S,
            onChange: $
          }
        ),
        l,
        /* @__PURE__ */ t(
          he,
          {
            label: o(e ? "editor.sendEdit" : "editor.sendReview"),
            onPress: j
          }
        )
      ] })
    }
  );
}
const ol = ["new", "editing", "tiers", "errors"], ss = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, os = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
};
function dl({
  tone: e,
  caption: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  if (e === "rejected" && !n)
    throw new Error("ListingStatusBadge: rejected requires its reason caption (rule Q1)");
  const d = o(ss[e]);
  return /* @__PURE__ */ u(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      role: "status",
      "aria-label": [d, e === "rejected" ? n ?? "" : ""].filter(Boolean).join(o("sr.listSeparator")),
      className: ["mds-listing-status", a].filter(Boolean).join(" "),
      "data-ds-check": "listing-status-badge",
      ...l,
      children: [
        /* @__PURE__ */ t(ne, { tone: os[e], label: d }),
        e === "rejected" && n ? /* @__PURE__ */ t("span", { className: "mds-listing-status-reason mds-type-caption", children: n }) : null
      ]
    }
  );
}
const ll = ["waiting", "done", "rejected"];
function cl({
  label: e,
  caption: n,
  age: a,
  unread: r = !1,
  leading: i,
  onPress: s,
  disabled: l,
  className: d,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const b = [
    r ? o("sr.unread") : "",
    e,
    n,
    a ? o("review.sinceAgo", { duration: a }) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ t(
    xe,
    {
      label: e,
      caption: n,
      leading: i,
      trailing: /* @__PURE__ */ u("span", { className: "mds-review-queue-item-end", children: [
        a ? /* @__PURE__ */ t("span", { className: "mds-review-queue-item-age mds-type-caption", children: o("review.sinceAgo", { duration: a }) }) : null,
        r ? /* @__PURE__ */ t("span", { className: "mds-review-queue-item-dot", "aria-hidden": "true" }) : null
      ] }),
      onPress: s,
      disabled: l,
      className: ["mds-review-queue-item", r ? "mds-review-queue-item--unread" : "", d].filter(Boolean).join(" "),
      id: m,
      style: c,
      ref: h,
      "data-ds-check": "review-queue-item",
      "aria-label": b,
      ...p
    }
  );
}
const ml = ["unread", "opened", "no-age"];
function ul({
  items: e,
  preview: n,
  state: a = "idle",
  onDismiss: r,
  onChange: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...c
}) {
  const [h, p] = N(() => e.checks.map(() => !1)), [b, f] = N("review"), [g, k] = N([]), [v, x] = N(""), [w, y] = N(!1), A = Fe(), P = h.length > 0 && h.every(Boolean), S = () => {
    i?.("approve", { reasons: [], text: "" });
  }, $ = () => {
    if (g.length === 0 && !v.trim()) {
      y(!0);
      return;
    }
    y(!1), i?.("reject", { reasons: g, text: v });
  };
  return /* @__PURE__ */ t(
    oe,
    {
      label: o("decision.title"),
      onDismiss: r,
      className: s,
      id: l,
      style: d,
      ref: m,
      "data-ds-check": "decision-card",
      ...c,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: b === "review" ? /* @__PURE__ */ u("div", { className: "mds-decision-card-review", children: [
        n ? /* @__PURE__ */ t("div", { className: "mds-decision-card-preview", children: n }) : null,
        /* @__PURE__ */ t($i, { label: o("decision.before"), children: /* @__PURE__ */ t(Be, { children: e.checks.map((B, Z) => /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            role: "checkbox",
            "aria-checked": h[Z] ?? !1,
            className: "mds-decision-card-check",
            onClick: () => {
              p((C) => C.map((j, I) => I === Z ? !j : j));
            },
            children: [
              /* @__PURE__ */ t("span", { className: "mds-decision-card-check-label mds-type-body", children: B }),
              h[Z] ? /* @__PURE__ */ t("span", { className: "mds-decision-card-check-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(be, { size: 20 }) }) : null
            ]
          },
          B
        )) }) }),
        P ? null : /* @__PURE__ */ t("span", { id: A, className: "mds-decision-card-reason mds-type-caption", children: o("review.tickAllFirst") }),
        /* @__PURE__ */ t(
          he,
          {
            label: o("review.approve"),
            onPress: S,
            disabled: !P,
            loading: a === "sending",
            describedBy: P ? void 0 : A,
            caption: o("review.reject"),
            onRetry: () => f("reject")
          }
        )
      ] }, "review") : /* @__PURE__ */ u("div", { className: "mds-decision-card-reject", children: [
        /* @__PURE__ */ t(
          Ut,
          {
            label: o("review.reject"),
            leading: e.reasons.map((B) => ({ value: B, label: B })),
            value: g,
            onChange: (B) => {
              k(B), y(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          He,
          {
            label: o("decision.reason"),
            caption: o(w ? "review.writeReason" : "decision.reasonOptional"),
            value: v,
            state: w ? "error" : "idle",
            onChange: (B) => {
              x(B), B.trim() && y(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          he,
          {
            label: o("review.sendRejection"),
            onPress: $,
            loading: a === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const hl = ["fresh", "all-checked", "reject", "reject-error"];
function pl({
  items: e,
  label: n,
  caption: a,
  details: r,
  leading: i,
  state: s = "idle",
  onDismiss: l,
  onChange: d,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const [f, g] = N("review"), [k, v] = N([]), [x, w] = N(""), [y, A] = N(!1), P = () => {
    d?.("approve", { reasons: [], text: "" });
  }, S = () => {
    if (k.length === 0 && !x.trim()) {
      A(!0);
      return;
    }
    A(!1), d?.("reject", { reasons: k, text: x });
  };
  return /* @__PURE__ */ t(
    oe,
    {
      label: o("driver.title"),
      onDismiss: l,
      className: m,
      id: c,
      style: h,
      ref: p,
      "data-ds-check": "driver-approval-card",
      ...b,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: f === "review" ? /* @__PURE__ */ u("div", { className: "mds-driver-approval-card-review", children: [
        /* @__PURE__ */ u("div", { className: "mds-driver-approval-card-head", children: [
          /* @__PURE__ */ t(q, { size: "lg", value: typeof i == "string" ? i : void 0, children: typeof i == "string" ? void 0 : i }),
          /* @__PURE__ */ u("span", { className: "mds-driver-approval-card-head-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-name mds-type-title-section", children: n }),
            a ? /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-region mds-type-caption", children: a }) : null
          ] })
        ] }),
        r ? /* @__PURE__ */ t(Be, { children: r }) : null,
        /* @__PURE__ */ t(
          he,
          {
            label: o("driverReview.approve"),
            onPress: P,
            loading: s === "sending",
            caption: o("driverReview.reject"),
            onRetry: () => g("reject")
          }
        )
      ] }, "review") : /* @__PURE__ */ u("div", { className: "mds-driver-approval-card-reject", children: [
        /* @__PURE__ */ t(
          Ut,
          {
            label: o("review.reject"),
            leading: e.reasons.map(($) => ({ value: $, label: $ })),
            value: k,
            onChange: ($) => {
              v($), A(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          He,
          {
            label: o("decision.reason"),
            caption: o(y ? "review.writeReason" : "decision.reasonOptional"),
            value: x,
            state: y ? "error" : "idle",
            onChange: ($) => {
              w($), $.trim() && A(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          he,
          {
            label: o("review.sendRejection"),
            onPress: S,
            loading: s === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const fl = ["review", "reject"];
function bl({
  label: e,
  caption: n,
  value: a,
  leading: r,
  onPress: i,
  disabled: s,
  className: l,
  id: d,
  style: m,
  ref: c,
  ...h
}) {
  const p = rt(a, en.reports), b = a >= 3 ? /* @__PURE__ */ t(ne, { tone: "waiting" }) : null, f = [e, `${o("report.reasonPrefix")}${n}`, p].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ t(
    xe,
    {
      label: e,
      caption: n,
      leading: r,
      value: /* @__PURE__ */ t("span", { className: "mds-report-item-count mds-type-amount-row", children: p }),
      trailing: b,
      onPress: i,
      disabled: s,
      className: ["mds-report-item", l].filter(Boolean).join(" "),
      id: d,
      style: m,
      ref: c,
      "data-ds-check": "report-item",
      "aria-label": f,
      ...h
    }
  );
}
const gl = ["one", "two", "three"];
export {
  he as ActionBar,
  io as ActionBarStates,
  Hd as AgendaList,
  Cd as AgendaListStates,
  xr as AmountField,
  Qs as AmountFieldStates,
  Xs as AmountKeypad,
  Ks as AmountKeypadStates,
  hs as AmountVisibilityProvider,
  hr as AmountVisibilityToggle,
  Os as AmountVisibilityToggleStates,
  $n as AmountsHiddenIcon,
  Cn as AmountsShownIcon,
  Bs as AppointmentIcon,
  Wo as AskButton,
  Go as AskButtonStates,
  yn as AskSymbolIcon,
  In as BackIcon,
  $a as BackspaceIcon,
  we as Button,
  ro as ButtonStates,
  Lt as CalendarIcon,
  Dt as CameraIcon,
  Zs as ChartIcon,
  zs as Checkbox,
  qs as CheckboxStates,
  Me as ClearIcon,
  ot as ClockIcon,
  Tt as CloseIcon,
  _t as ConfirmSheet,
  Po as ConfirmSheetStates,
  es as ContactBar,
  Od as ContactBarStates,
  ed as ContextBar,
  td as ContextBarStates,
  It as DangerIcon,
  co as DatePicker,
  mo as DatePickerStates,
  uo as DateQuickChips,
  ho as DateQuickChipsStates,
  jd as DayTimeline,
  Md as DayTimelineStates,
  xd as DebtCard,
  yd as DebtCardStates,
  As as DebtIcon,
  wd as DebtSummary,
  Nd as DebtSummaryStates,
  ul as DecisionCard,
  hl as DecisionCardStates,
  Id as DeliveryRequestCard,
  Vd as DeliveryRequestCardStates,
  Ns as DeltaDownIcon,
  ws as DeltaUpIcon,
  ea as DraftIcon,
  pl as DriverApprovalCard,
  fl as DriverApprovalCardStates,
  Wd as DriverApprovalStatus,
  Gd as DriverApprovalStatusStates,
  _d as DriverJobCard,
  Ud as DriverJobCardStates,
  bo as DurationPicker,
  go as DurationPickerStates,
  ze as EmptyState,
  ko as EmptyStateStates,
  ma as EntityApprovedIcon,
  q as EntityMark,
  vo as EntityMarkStates,
  ha as EntityPendingIcon,
  zd as EvidenceSlot,
  qd as EvidenceSlotStates,
  Ct as ExpandIcon,
  qn as FieldErrorIcon,
  Is as FileIcon,
  Ut as FilterChips,
  Io as FilterChipsStates,
  Ee as ForwardIcon,
  ka as FundBankIcon,
  gd as FundCard,
  kd as FundCardStates,
  ba as FundCashIcon,
  Ao as FundPicker,
  So as FundPickerStates,
  xa as FundWalletIcon,
  Kd as Gallery,
  Jd as GalleryStates,
  Eo as HeroSurface,
  Oo as HeroSurfaceStates,
  J as IconButton,
  no as IconButtonStates,
  da as InfoIcon,
  md as InlineBanner,
  ud as InlineBannerStates,
  Rd as IssueProposalCard,
  Ed as IssueProposalCardStates,
  Pa as JobFailedIcon,
  Ki as JobTrack,
  Fd as JobTrackStates,
  hn as LONG_PRESS_MS,
  fs as LayersProvider,
  Vs as LinkIcon,
  Qd as ListingCard,
  Xd as ListingCardStates,
  sl as ListingEditor,
  ol as ListingEditorStates,
  dl as ListingStatusBadge,
  ll as ListingStatusBadgeStates,
  At as LocationSlot,
  Yd as LocationSlotStates,
  sa as LockedIcon,
  er as MapPinIcon,
  Ri as Metric,
  _o as MetricSmall,
  Uo as MetricSmallStates,
  Yo as MetricStates,
  Ea as MicIcon,
  Va as MinusIcon,
  te as Money,
  Es as MoneyStates,
  Hr as MonthGrid,
  ao as MonthGridStates,
  qt as MonthSheet,
  Zt as MoreIcon,
  _a as MovementInIcon,
  Wa as MovementOutIcon,
  hd as MovementRow,
  pd as MovementRowStates,
  Js as MovementTypeControl,
  eo as MovementTypeControlStates,
  Pn as NavDeliveryIcon,
  vs as NavFinanceIcon,
  ys as NavMarketIcon,
  xs as NavOrdersIcon,
  ks as NavTodayIcon,
  Ls as NoteIcon,
  Qo as NotificationsButton,
  Xo as NotificationsButtonStates,
  Mn as NotificationsIcon,
  zo as ObjectCard,
  qo as ObjectCardStates,
  xe as ObjectRow,
  xo as ObjectRowStates,
  ra as OfflineIcon,
  Ad as OrderCard,
  Sd as OrderCardStates,
  Ps as OrderIcon,
  id as PageHeader,
  sd as PageHeaderStates,
  wo as PartyPicker,
  No as PartyPickerStates,
  Fs as PauseIcon,
  qi as PaymentProgress,
  vd as PaymentProgressStates,
  Dr as PeriodSwitcher,
  lo as PeriodSwitcherStates,
  Qa as PhoneIcon,
  jo as PhotoUploader,
  Mo as PhotoUploaderStates,
  Vt as PlusIcon,
  js as PriceTierIcon,
  el as PriceTierTable,
  tl as PriceTierTableStates,
  Ko as ProjectSwitcher,
  Jo as ProjectSwitcherStates,
  Ar as QuantityStepper,
  to as QuantityStepperStates,
  Ld as QuoteCard,
  Dd as QuoteCardStates,
  Ss as QuoteIcon,
  Rs as RTL_FLIP_ICONS,
  Ys as Radio,
  _s as RadioStates,
  Hs as ReportIcon,
  bl as ReportItem,
  gl as ReportItemStates,
  rl as ReportSheet,
  il as ReportSheetStates,
  na as RetryIcon,
  Ms as ReviewIcon,
  cl as ReviewQueueItem,
  ml as ReviewQueueItemStates,
  od as SaveState,
  dd as SaveStateStates,
  fr as SearchField,
  Ws as SearchFieldStates,
  En as SearchIcon,
  $i as Section,
  Do as SectionStates,
  lt as SegmentedControl,
  so as SegmentedControlStates,
  be as SelectedIcon,
  Ts as SendIcon,
  oe as Sheet,
  oo as SheetStates,
  M as Skeleton,
  yo as SkeletonStates,
  To as SlideToConfirm,
  $o as SlideToConfirmStates,
  Ds as SlidersIcon,
  Td as SlotPicker,
  $d as SlotPickerStates,
  ne as StatusBadge,
  Bo as StatusBadgeStates,
  Qi as StatusTrack,
  Zd as StatusTrackStates,
  za as StopIcon,
  nl as SupplierHeader,
  al as SupplierHeaderStates,
  Be as Surface,
  Vo as SurfaceStates,
  ad as TabBar,
  rd as TabBarStates,
  nd as TabBarTab,
  $s as TableIcon,
  He as TextArea,
  Gs as TextAreaStates,
  tt as TextField,
  Zo as TextFieldStates,
  Fo as Tile,
  Ro as TileStates,
  po as TimePicker,
  fo as TimePickerStates,
  ld as Toast,
  cd as ToastStates,
  pr as Toggle,
  Us as ToggleStates,
  $t as ToneDoneIcon,
  Kn as ToneInfoIcon,
  st as ToneProblemIcon,
  Gn as ToneWaitingIcon,
  wa as TransferIcon,
  fd as TransferRow,
  bd as TransferRowStates,
  Cs as TrashIcon,
  Ho as VoiceInput,
  Co as VoiceInputStates,
  Pd as WeekStrip,
  Bd as WeekStripStates,
  nt as Well,
  Lo as WellStates,
  Ka as WhatsappIcon,
  ir as ZoomInIcon,
  or as ZoomOutIcon,
  nn as ar,
  tn as arBase,
  jr as currentPeriod,
  se as dateKey,
  dt as daysInMonth,
  G as epochDays,
  W as formatDateParts,
  et as formatDuration,
  Q as formatMoney,
  Et as formatPeriod,
  dn as formatTime12,
  Yt as formatTimeValue,
  ve as fromEpochDays,
  R as getMoneyTexts,
  je as getToken,
  Mr as isSamePeriod,
  Br as monthEndOf,
  Rt as monthStartOf,
  vr as normalizeAmount,
  Oe as normalizePeriod,
  St as offersCountWord,
  us as overriddenText,
  cs as overrideTexts,
  ue as parseDateParts,
  Ie as periodEnd,
  rt as pluralAr,
  Bt as pluralNouns,
  ms as resetTextOverrides,
  Ce as startOfToday,
  ht as stepPeriod,
  o as t,
  Ji as toInternational,
  fe as tokens,
  de as useAmountVisibility,
  ps as useCountUp,
  gs as useOpenSheetCount,
  Ht as usePendingDelay,
  H as usePress,
  bs as useSheetLayer,
  bn as useVisualViewport,
  Ft as weekStartOf
};
