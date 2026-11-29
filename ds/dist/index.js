import { jsx as t, jsxs as u, Fragment as q } from "react/jsx-runtime";
import { useMemo as ve, useContext as We, createContext as kt, useState as S, useRef as V, useCallback as ae, useEffect as _, useReducer as zt, useId as Ge, useLayoutEffect as qt, Children as Yt } from "react";
const ce = {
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
  let n = ce;
  for (const a of e.split("."))
    n = n[a];
  return n;
}
const _t = {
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
  "lab.h.chartsCompose": { kind: "title", text: "تركيب الرسوم" }
}, Ut = {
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
}, Wt = { ...Ut, ..._t };
let Ze = {};
function Xs(e) {
  Ze = { ...e };
}
function Js() {
  Ze = {};
}
function ei(e) {
  return Ze[e];
}
function l(e, n) {
  let a = Ze[e] ?? Wt[e].text;
  if (n)
    for (const [r, s] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(s));
  return a;
}
const vt = {
  movements: { zero: "لا حركات", one: "حركة واحدة", two: "حركتين", few: "حركات", many: "حركة" },
  orders: { zero: "لا طلبات", one: "طلب واحد", two: "طلتان", few: "طلبات", many: "طلب" },
  quotes: { zero: "لا عروض", one: "عرض واحد", two: "عرضان", few: "عروض", many: "عرض" },
  results: { zero: "لا نتائج", one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" },
  unread: { zero: "لا شيء غير مقروء", one: "غير مقروء واحد", two: "غير مقروءان", few: "غير مقروءة", many: "غير مقروءة" },
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: "لا عناصر", one: "عنصر واحد", two: "عنصران", few: "عناصر", many: "عنصر" }
};
function D() {
  return {
    unit: l("money.unit"),
    minus: l("money.ariaMinus"),
    dinar: l("money.ariaDinar"),
    fils: l("money.ariaFils"),
    and: l("money.ariaAnd"),
    forYou: l("money.forYou"),
    againstYou: l("money.againstYou"),
    hidden: l("money.ariaHidden"),
    missing: l("money.ariaMissing"),
    hiddenGlyph: l("money.hiddenGlyph"),
    missingGlyph: l("money.missing")
  };
}
const Gt = new Intl.PluralRules("ar");
function yt(e, n) {
  switch (Gt.select(e)) {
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
const Qt = "ص", Kt = "م";
function at(e) {
  return `${e < 10 ? "0" : ""}${e}`;
}
function Xt(e) {
  return e instanceof Date ? { h: e.getHours(), m: e.getMinutes() } : e;
}
function Jt(e) {
  const { h: n, m: a } = Xt(e), r = n < 12 ? Qt : Kt, s = n % 12 === 0 ? 12 : n % 12;
  return `${at(s)}:${at(a)} ${r}`;
}
const Ve = "−", en = "+", ye = 3;
function tn(e) {
  const n = String(e).trim(), a = n.startsWith("-"), r = a ? n.slice(1) : n, [s = "0", i = ""] = r.split("."), d = s.replace(/[^0-9]/g, "") || "0", o = (i + "000").slice(0, ye), m = BigInt(d) * 10n ** BigInt(ye) + BigInt(o || "0");
  return { negative: a, fils: m };
}
function nn(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function an(e) {
  const n = 10n ** BigInt(ye), a = e / n, r = e % n;
  return {
    int: nn(a.toString()),
    frac: r === 0n ? "" : `.${r.toString().padStart(ye, "0")}`
  };
}
function Le(e, n) {
  const a = 10n ** BigInt(ye), r = e / a, s = e % a;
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
  const { negative: s, fils: i } = tn(e), d = an(i), o = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", m = o ? "" : n.flow === "in" ? en : n.flow === "out" ? Ve : n.flow === "transfer" ? "" : s ? Ve : "", c = `${m}${d.int}${d.frac}`, h = o ? `${o} ${c} ${a.unit}` : `${c} ${a.unit}`;
  let p;
  return o ? p = `${o} ${Le(i, a)}` : m === Ve ? p = `${a.minus} ${Le(i, a)}` : p = Le(i, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: m,
    int: d.int,
    frac: d.frac,
    unit: a.unit,
    debtWord: o,
    display: h,
    aria: p
  };
}
const Nt = kt({ hidden: !1 });
function ti({ children: e, hidden: n = !1 }) {
  const a = ve(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ t(Nt.Provider, { value: a, children: e });
}
function ie() {
  const { hidden: e } = We(Nt);
  return { hidden: e, visible: !e };
}
const rn = 500, sn = xt("motion.press-cancel-px");
function M(e = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = e, [s, i] = S(!1), d = V(null), o = V(null), m = V(!1), c = ae(() => {
    o.current !== null && (clearTimeout(o.current), o.current = null);
  }, []), h = ae(() => {
    c(), d.current = null, m.current = !1, i(!1);
  }, [c]), p = ae(
    (g) => {
      if (!r && !(g.pointerType === "mouse" && g.button !== 0)) {
        if (typeof g.currentTarget.setPointerCapture == "function")
          try {
            g.currentTarget.setPointerCapture(g.pointerId);
          } catch {
          }
        d.current = { x: g.clientX, y: g.clientY }, m.current = !1, i(!0), a && (o.current = setTimeout(() => {
          m.current = !0, a();
        }, rn));
      }
    },
    [r, a]
  ), b = ae(
    (g) => {
      if (!s || d.current === null) return;
      const k = g.clientX - d.current.x, x = g.clientY - d.current.y;
      Math.hypot(k, x) > sn && h();
    },
    [s, h]
  ), f = ae(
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
const dn = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : wt(window.visualViewport);
function wt(e) {
  const n = e.height, a = e.offsetTop, r = Math.max(0, window.innerHeight - n - a);
  return { height: n, offsetTop: a, scale: e.scale, keyboardHeight: r };
}
function on() {
  const [e, n] = S(dn);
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
  const [n, a] = S(!1);
  return _(() => {
    if (!e) return;
    const r = window.setTimeout(() => a(!0), ce.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [e]), e && n;
}
function ln(e) {
  return 1 - Math.pow(1 - e, 3);
}
function cn() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ni(e, n, a) {
  const [r, s] = S(() => a ? e : n), i = V(0), d = cn();
  return _(() => {
    if (d || !a || e === n) {
      const p = requestAnimationFrame(() => s(n));
      return () => cancelAnimationFrame(p);
    }
    const m = performance.now(), c = ce.motion.count.ms, h = (p) => {
      const b = Math.min(1, (p - m) / c);
      s(e + (n - e) * ln(b)), b < 1 && (i.current = requestAnimationFrame(h));
    };
    return i.current = requestAnimationFrame(h), () => cancelAnimationFrame(i.current);
  }, [a, e, n, d]), _(() => () => cancelAnimationFrame(i.current), []), a && !d && e !== n && r !== n ? r : n;
}
const Qe = kt({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function mn(e, n) {
  switch (n.type) {
    case "register":
      return e.includes(n.id) ? e : [...e, n.id];
    case "unregister":
      return e.includes(n.id) ? e.filter((a) => a !== n.id) : e;
    default:
      return e;
  }
}
function ai({ children: e }) {
  const [n, a] = zt(mn, []), r = ae((d) => a({ type: "register", id: d }), []), s = ae((d) => a({ type: "unregister", id: d }), []), i = ve(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: s }),
    [n, r, s]
  );
  return /* @__PURE__ */ t(Qe.Provider, { value: i, children: e });
}
function ri() {
  const { sheetIds: e, registerSheet: n, unregisterSheet: a } = We(Qe), r = Ge();
  qt(() => (n(r), () => a(r)), [r, n, a]);
  const s = e.indexOf(r) + 1 || e.length + 1, i = Math.min(s, 2), d = s === e.length;
  return {
    level: i,
    overLimit: s > 2,
    sheetZ: i === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: i === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: d
  };
}
function si() {
  const { sheetIds: e } = We(Qe);
  return e.length;
}
const un = /* @__PURE__ */ u("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ t("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ t("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function hn({ size: e = 28, className: n, ...a }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: un
    }
  );
}
const pn = {
  regular: /* @__PURE__ */ t("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
};
function ii({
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
      children: pn[n]
    }
  );
}
const fn = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
};
function di({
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
      children: fn[n]
    }
  );
}
const bn = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function oi({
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
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function kn({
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
      children: gn[n]
    }
  );
}
const xn = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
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
      children: xn[n]
    }
  );
}
const vn = {
  regular: /* @__PURE__ */ t("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function yn({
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
      children: vn[n]
    }
  );
}
const Nn = {
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Pn[n]
    }
  );
}
const Mn = {
  bold: /* @__PURE__ */ t("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function Ke({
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
      children: Mn[n]
    }
  );
}
const jn = {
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
      children: jn[n]
    }
  );
}
const Hn = {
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
      children: Hn[n]
    }
  );
}
const Cn = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function ge({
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
  regular: /* @__PURE__ */ t("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function Zn({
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
      children: Tn[n]
    }
  );
}
const $n = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function we({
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
      children: $n[n]
    }
  );
}
const In = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Vn({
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
      children: In[n]
    }
  );
}
const Ln = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function ci({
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
      children: Ln[n]
    }
  );
}
const Fn = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function mi({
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
const Dn = {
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
      children: Dn[n]
    }
  );
}
const En = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function Rn({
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
const On = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Xe({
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
const zn = {
  bold: /* @__PURE__ */ t("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function qn({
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
      children: zn[n]
    }
  );
}
const Yn = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function Wn({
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
      children: Un[n]
    }
  );
}
const Gn = {
  regular: /* @__PURE__ */ t("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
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
      children: ta[n]
    }
  );
}
const na = {
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function aa({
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
      children: na[n]
    }
  );
}
const ra = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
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
      children: ia[n]
    }
  );
}
const da = {
  regular: /* @__PURE__ */ t("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function oa({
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
      children: da[n]
    }
  );
}
const la = {
  regular: /* @__PURE__ */ t("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: ha[n]
    }
  );
}
const fa = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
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
      children: fa[n]
    }
  );
}
const ba = {
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function hi({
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
      children: ba[n]
    }
  );
}
const ga = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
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
const xa = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function pi({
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
      children: xa[n]
    }
  );
}
const va = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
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
      children: va[n]
    }
  );
}
const ya = {
  regular: /* @__PURE__ */ t("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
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
      children: ya[n]
    }
  );
}
const Na = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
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
      children: Na[n]
    }
  );
}
const wa = {
  regular: /* @__PURE__ */ t("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" })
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
      children: wa[n]
    }
  );
}
const Aa = {
  regular: /* @__PURE__ */ t("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
};
function Sa({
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
const Pa = {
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
      children: Pa[n]
    }
  );
}
const Ba = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function Ma({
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
      children: Ba[n]
    }
  );
}
const ja = {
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
      children: ja[n]
    }
  );
}
const Ha = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function Je({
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
      children: Ha[n]
    }
  );
}
const Ca = {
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
      children: Ca[n]
    }
  );
}
const Ta = {
  regular: /* @__PURE__ */ t("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function Za({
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
const $a = {
  regular: /* @__PURE__ */ t("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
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
      children: Va[n]
    }
  );
}
const La = {
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function Fa({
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
      children: La[n]
    }
  );
}
const Da = {
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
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
      children: Da[n]
    }
  );
}
const Ra = {
  regular: /* @__PURE__ */ t("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function Oa({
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
      children: Ra[n]
    }
  );
}
const za = {
  regular: /* @__PURE__ */ t("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Ua[n]
    }
  );
}
const Wa = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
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
      children: Wa[n]
    }
  );
}
const Ga = {
  regular: /* @__PURE__ */ t("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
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
      children: Ga[n]
    }
  );
}
const Qa = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Ka({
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
const Xa = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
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
  regular: /* @__PURE__ */ t("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: er[n]
    }
  );
}
const tr = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function Ai({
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
      children: tr[n]
    }
  );
}
const nr = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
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
      children: nr[n]
    }
  );
}
const ar = {
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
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
      children: ar[n]
    }
  );
}
const rr = {
  bold: /* @__PURE__ */ t("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function Bi({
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
      children: rr[n]
    }
  );
}
const Mi = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send"];
function K({
  value: e,
  flow: n,
  debt: a,
  size: r = "md",
  state: s = "idle",
  disabled: i = !1,
  className: d,
  id: o,
  style: m,
  ref: c,
  ...h
}) {
  const { hidden: p } = ie(), b = p && e !== null && e !== void 0, f = G(e, { flow: n, debt: a, hidden: b, texts: D() }), g = ["mds-money", `mds-money--${r}`, r === "lg" ? "mds-number-lg" : "", i ? "mds-money--disabled" : "", d].filter(Boolean).join(" ");
  return s === "loading" ? /* @__PURE__ */ t("span", { ref: c, id: o, style: m, className: g, "aria-busy": "true", ...h, children: /* @__PURE__ */ t("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) }) : /* @__PURE__ */ u("span", { ref: c, id: o, style: m, className: g, ...h, children: [
    /* @__PURE__ */ u("span", { className: "mds-money-visual", "aria-hidden": "true", children: [
      f.debtWord ? /* @__PURE__ */ t("span", { className: "mds-money-debt", children: f.debtWord }) : null,
      f.missing ? /* @__PURE__ */ t("span", { className: "mds-money-missing", children: D().missingGlyph }) : /* @__PURE__ */ u(q, { children: [
        /* @__PURE__ */ t("bdi", { className: "mds-money-value", dir: "ltr", children: f.hidden ? D().hiddenGlyph : /* @__PURE__ */ u(q, { children: [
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
const ji = [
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
function sr({
  onChange: e,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: s,
  style: i,
  ref: d,
  ...o
}) {
  const { hidden: m, visible: c } = ie(), h = m ? Sn : wn, p = l(m ? "button.showAmounts" : "button.hideAmounts"), b = [
    "mds-amount-visibility-toggle",
    a === "large" ? "mds-amount-visibility-toggle--large" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: d,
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
const Hi = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function Ci({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: d,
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
    d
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
    /* @__PURE__ */ t("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ t(ge, { size: 14 }) }),
    /* @__PURE__ */ u("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-checkbox-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    i === "error" ? /* @__PURE__ */ t("span", { className: "mds-checkbox-error mds-type-caption", children: l("checkbox.tickThis") }) : null
  ] });
}
const Ti = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function Zi({
  label: e,
  items: n,
  value: a,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: d,
  id: o,
  style: m,
  ref: c,
  ...h
}) {
  const p = Ge(), b = [
    "mds-radio",
    s ? "mds-radio--disabled" : "",
    i === "error" ? "mds-radio--error" : "",
    d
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
    i === "error" ? /* @__PURE__ */ t("span", { className: "mds-radio-error mds-type-caption", children: l("radio.choose").replace("{label}", e) }) : null
  ] });
}
const $i = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function ir({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: s = !1,
  className: i,
  id: d,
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
  return /* @__PURE__ */ u("label", { ref: m, id: d, style: o, className: h, ...c, children: [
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
    /* @__PURE__ */ t("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-toggle-track", children: /* @__PURE__ */ t("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ t(ge, { size: 14 }) }) }) })
  ] });
}
const Ii = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function dr({
  label: e,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  className: i,
  id: d,
  style: o,
  ref: m,
  ...c
}) {
  const h = a.length > 0, p = [
    "mds-search-field",
    s ? "mds-search-field--disabled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: m, id: d, style: o, className: p, ...c, children: [
    /* @__PURE__ */ t(Zn, { size: 20 }),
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
      or,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function or({ onClear: e }) {
  const { isPressed: n, pressProps: a } = M({ onPress: e });
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": l("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ t(we, { size: 20 })
    }
  );
}
const Vi = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function et({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  placeholder: s,
  state: i = "idle",
  disabled: d = !1,
  optional: o = !1,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = Ge(), g = ve(() => `${f}-error`, [f]), k = [
    "mds-field",
    "mds-text-area",
    i === "error" ? "mds-text-area--error" : "",
    d ? "mds-text-area--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { id: c, style: h, className: k, ...b, children: [
    /* @__PURE__ */ u("label", { className: "mds-text-area-label mds-type-label", htmlFor: c ?? f, children: [
      e,
      o ? /* @__PURE__ */ t("span", { className: "mds-text-area-optional mds-type-caption", children: l("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "textarea",
      {
        ref: p,
        id: c ?? f,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: d,
        placeholder: s,
        "aria-multiline": "true",
        "aria-invalid": i === "error" || void 0,
        "aria-describedby": i === "error" ? g : void 0,
        enterKeyHint: "enter",
        onChange: (x) => r?.(x.target.value),
        onInput: (x) => {
          const v = x.currentTarget;
          v.style.height = "auto", v.style.height = `${v.scrollHeight}px`;
        }
      }
    ),
    i === "error" ? /* @__PURE__ */ u("span", { id: g, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ t(Vn, { size: 16 }),
      /* @__PURE__ */ t("span", { children: n })
    ] }) : n ? /* @__PURE__ */ t("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ t("span", { children: n }) }) : null
  ] });
}
const Li = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
], rt = 1632, lr = 1641, cr = 1643;
function mr(e) {
  let n = "", a = !1;
  for (const s of e) {
    const i = s.codePointAt(0);
    if (i >= rt && i <= lr) {
      const d = String(i - rt);
      n = r(n, d);
      continue;
    }
    if (s >= "0" && s <= "9") {
      n = r(n, s);
      continue;
    }
    if ((i === cr || s === "." || s === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function r(s, i) {
    return s.includes(".") && s.length - s.indexOf(".") - 1 >= 3 || s === "0" && i === "0" ? s : s === "0" ? i : s + i;
  }
}
function ur({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  draft: d = !1,
  className: o,
  id: m,
  style: c,
  ref: h,
  useSystemKeyboard: p = !0,
  ...b
}) {
  const [f, g] = S(!1), k = [
    "mds-amount-field",
    s ? "mds-amount-field--disabled" : "",
    i === "error" ? "mds-amount-field--error" : "",
    d ? "mds-amount-field--draft" : "",
    o
  ].filter(Boolean).join(" "), x = f || a === "" ? a : G(a, { texts: D() }).int + (a.includes(".") ? G(a, { texts: D() }).frac : "");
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
            x.length > 13 ? "mds-number-lg" : ""
          ].filter(Boolean).join(" "),
          inputMode: p ? "decimal" : "none",
          enterKeyHint: "next",
          value: x,
          disabled: s,
          "aria-label": e,
          "aria-invalid": i === "error" || void 0,
          onFocus: () => g(!0),
          onBlur: () => g(!1),
          "data-long": x.length > 13 ? "true" : void 0,
          onChange: (v) => r?.(mr(v.target.value))
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-amount-field-unit", children: D().unit })
    ] }),
    i === "error" && n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const Fi = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], J = {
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
function ee({ value: e, label: n, style: a, disabled: r, onPress: s }) {
  const { isPressed: i, pressProps: d } = M({ onPress: s, disabled: r }), o = [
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
      "aria-label": l(n),
      "aria-disabled": r || void 0,
      disabled: r,
      ...d,
      children: /* @__PURE__ */ t("span", { className: "mds-keypad-key-label mds-number-lg", children: e })
    }
  );
}
function hr({ style: e, disabled: n, onPress: a, onLongPress: r }) {
  const { isPressed: s, pressProps: i } = M({ onPress: a, onLongPress: r, disabled: n }), d = [
    "mds-keypad-key",
    "mds-keypad-key--backspace",
    s ? "mds-keypad-key--pressed" : "",
    n ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: d,
      style: e,
      "aria-label": l("keypad.srBackspace"),
      "aria-disabled": n || void 0,
      disabled: n,
      ...i,
      children: /* @__PURE__ */ t(Sa, { size: 24 })
    }
  );
}
function Di({
  value: e = "",
  onChange: n,
  onLongPress: a,
  disabled: r = !1,
  className: s,
  id: i,
  style: d,
  ref: o,
  ...m
}) {
  const c = e.includes("."), h = c ? (e.split(".")[1] ?? "").length : 0, p = c && h >= 3, b = ["mds-keypad", r ? "mds-keypad--disabled" : "", s].filter(Boolean).join(" "), f = (g) => r || g === "." && c || g !== "." && p;
  return /* @__PURE__ */ u(
    "div",
    {
      ref: o,
      id: i,
      style: d,
      className: b,
      dir: "ltr",
      role: "group",
      "aria-label": l("keypad.srGroup"),
      "data-value": e,
      ...m,
      children: [
        /* @__PURE__ */ t(ee, { value: "1", label: J[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: f("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ t(ee, { value: "2", label: J[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: f("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ t(ee, { value: "3", label: J[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: f("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ t(
          hr,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ t(ee, { value: "4", label: J[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: f("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ t(ee, { value: "5", label: J[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: f("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ t(ee, { value: "6", label: J[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: f("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ t(ee, { value: "7", label: J[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: f("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ t(ee, { value: "8", label: J[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: f("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ t(ee, { value: "9", label: J[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: f("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ t(ee, { value: ".", label: J["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: f("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ t(ee, { value: "0", label: J[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: f("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ t(ee, { value: "000", label: J["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: f("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const Ei = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], ue = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function Ri({
  value: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: s,
  id: i,
  style: d,
  ref: o,
  ...m
}) {
  const c = [
    "mds-movement-type",
    r === "error" ? "mds-movement-type--error" : "",
    s
  ].filter(Boolean).join(" "), h = (p, b) => {
    const f = p === void 0 ? -1 : ue.findIndex((g) => g.value === p);
    return ue[(f + b + ue.length) % ue.length] ?? ue[0];
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: o,
      id: i,
      style: d,
      className: c,
      role: "radiogroup",
      "aria-label": l("movementType.srGroup"),
      "data-value": e ?? "",
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-segmented", children: ue.map((p) => /* @__PURE__ */ t(
          pr,
          {
            segment: p,
            selected: p.value === e,
            disabled: a,
            onChange: n,
            walk: h
          },
          p.value
        )) }),
        r === "error" ? /* @__PURE__ */ t("span", { className: "mds-movement-type-error mds-type-caption", children: l("movementType.choose") }) : null
      ]
    }
  );
}
function pr({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r,
  walk: s
}) {
  const { isPressed: i, pressProps: d } = M({ onPress: () => r?.(e.value), disabled: a }), o = [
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
      "aria-label": l(e.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (m) => {
        const c = m.key === "ArrowLeft" || m.key === "ArrowDown" ? 1 : m.key === "ArrowRight" || m.key === "ArrowUp" ? -1 : 0;
        if (c === 0) return;
        m.preventDefault();
        const h = s(e.value, c);
        r?.(h.value);
        const p = m.currentTarget.parentElement;
        (p ? Array.from(p.querySelectorAll('[role="radio"]')) : [])[ue.findIndex((f) => f.value === h.value)]?.focus();
      },
      ...d,
      children: /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: l(e.word) })
    }
  );
}
const Oi = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
], fr = xt("motion.response-max-ms");
function br({
  label: e,
  value: n,
  onChange: a,
  min: r = 0,
  max: s,
  step: i = 1,
  disabled: d = !1,
  className: o,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const b = n ?? r, f = d || b <= r, g = d || s !== void 0 && b >= s, [k, x] = S(null), v = k ?? String(b), y = V(null), N = V(() => {
  }), w = V(n), j = ae(() => {
    y.current !== null && (clearInterval(y.current), y.current = null);
  }, []), A = ae(
    (L) => {
      x(null);
      const I = (w.current ?? r) + L * i;
      I < r || s !== void 0 && I > s || a?.(I);
    },
    [r, s, i, a]
  );
  _(() => {
    N.current = A, w.current = n;
  });
  const E = ae((L) => {
    j(), N.current(L), y.current = setInterval(() => N.current(L), fr);
  }, [j]);
  _(() => j, [j]);
  const H = ["mds-quantity-stepper", d ? "mds-quantity-stepper--disabled" : "", o].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: h,
      id: m,
      style: c,
      className: H,
      dir: "ltr",
      role: "group",
      "aria-label": e,
      "data-value": b,
      ...p,
      children: [
        /* @__PURE__ */ t(
          st,
          {
            icon: /* @__PURE__ */ t(Ma, { size: 20 }),
            name: l("quantity.decrease"),
            disabled: f,
            step: () => A(-1),
            startRepeat: () => E(-1),
            stopRepeat: j
          }
        ),
        /* @__PURE__ */ t(
          "input",
          {
            type: "text",
            className: "mds-quantity-stepper-input mds-type-amount-row",
            inputMode: "numeric",
            "aria-label": e,
            value: v,
            disabled: d,
            onFocus: () => x(String(b)),
            onChange: (L) => {
              const I = L.currentTarget.value;
              x(I);
              const P = Number.parseInt(I, 10);
              Number.isFinite(P) && P >= r && (s === void 0 || P <= s) && a?.(P);
            },
            onBlur: () => {
              const L = Number.parseInt(k ?? "", 10), I = Number.isFinite(L) ? Math.min(Math.max(L, r), s ?? Number.MAX_SAFE_INTEGER) : b, P = Math.round(I / i) * i, T = Math.min(Math.max(P, r), s ?? Number.MAX_SAFE_INTEGER);
              T !== b && a?.(T), x(null);
            }
          }
        ),
        /* @__PURE__ */ t(
          st,
          {
            icon: /* @__PURE__ */ t(Ht, { size: 20 }),
            name: l("quantity.increase"),
            disabled: g,
            step: () => A(1),
            startRepeat: () => E(1),
            stopRepeat: j
          }
        )
      ]
    }
  );
}
function st({
  icon: e,
  name: n,
  disabled: a,
  step: r,
  startRepeat: s,
  stopRepeat: i
}) {
  const { isPressed: d, pressProps: o } = M({
    onPress: r,
    onLongPress: s,
    disabled: a
  }), m = [
    "mds-quantity-stepper-button",
    d ? "mds-quantity-stepper-button--pressed" : ""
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
const zi = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], gr = {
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
function de(e) {
  if (!e) return;
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)) && !(r < 1 || r > 12 || a < 1 || a > tt(s, r)))
    return { year: s, month: r, day: a };
}
function tt(e, n) {
  return new Date(Date.UTC(e, n, 0)).getUTCDate();
}
function Y(e) {
  return `${Ne(e.day)}/${Ne(e.month)}/${e.year}`;
}
function U(e) {
  return Math.floor(Date.UTC(e.year, e.month - 1, e.day) / 864e5);
}
function he(e) {
  const n = new Date(e * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function ne(e) {
  const n = de(e);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function Ne(e) {
  return e < 10 ? `0${e}` : String(e);
}
function kr(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function Zt(e, n) {
  const a = (kr(e) - n + 7) % 7;
  return he(U(e) - a);
}
function $t(e) {
  return { year: e.year, month: e.month, day: 1 };
}
function xr(e) {
  return { year: e.year, month: e.month, day: tt(e.year, e.month) };
}
function $e(e, n) {
  const a = de(e.start);
  if (!a) return e;
  if (e.size === "week")
    return { ...e, start: Y(Zt(a, n)) };
  if (e.size === "month")
    return { ...e, start: Y($t(a)) };
  if (e.size === "custom") {
    const r = de(e.end ?? e.start) ?? a, [s, i] = U(a) <= U(r) ? [a, r] : [r, a];
    return { size: "custom", start: Y(s), end: Y(i) };
  }
  return { ...e, start: Y(a) };
}
function je(e) {
  const n = de(e.start);
  return n ? e.size === "day" ? n : e.size === "week" ? he(U(n) + 6) : e.size === "month" ? xr(n) : de(e.end ?? e.start) ?? n : Ae();
}
function it(e, n, a) {
  const r = $e(e, n), s = de(r.start);
  if (!s) return r;
  if (r.size === "month") {
    const i = s.month + a, d = i < 1 ? { year: s.year - 1, month: 12, day: 1 } : i > 12 ? { year: s.year + 1, month: 1, day: 1 } : { year: s.year, month: i, day: 1 };
    return { size: "month", start: Y(d) };
  }
  if (r.size === "week")
    return { size: "week", start: Y(he(U(s) + a * 7)) };
  if (r.size === "custom") {
    const i = U(je(r)) - U(s) + 1, d = a * i;
    return {
      size: "custom",
      start: Y(he(U(s) + d)),
      end: Y(he(U(je(r)) + d))
    };
  }
  return { size: "day", start: Y(he(U(s) + a)) };
}
function vr(e, n, a) {
  return e === "month" ? { size: "month", start: Y($t(a)) } : e === "week" ? { size: "week", start: Y(Zt(a, n)) } : { size: "day", start: Y(a) };
}
function yr(e, n) {
  return ne(e.start) === ne(n.start) && e.size === n.size;
}
function Ae() {
  const e = /* @__PURE__ */ new Date();
  return { year: e.getFullYear(), month: e.getMonth() + 1, day: e.getDate() };
}
function He(e) {
  return l(gr[e]);
}
function Ce(e) {
  return `${e.day} ${He(e.month)}`;
}
function It(e, n, a = Ae()) {
  const r = $e(e, n), s = de(r.start);
  if (!s) return { text: "", spoken: "" };
  const i = je(r);
  return r.size === "month" ? {
    text: `${Ne(s.month)}/${s.year}`,
    spoken: `${He(s.month)} ${s.year}`
  } : r.size === "week" ? {
    text: `${dt(s)} – ${dt(i)}`,
    spoken: `${Ce(s)} ${l("period.spokenTo")} ${ot(i, s)}`
  } : r.size === "custom" ? {
    text: `${Y(s)} – ${Y(i)}`,
    spoken: `${Ce(s)} ${l("period.spokenTo")} ${ot(i, s)}`
  } : {
    text: U(s) === U(a) ? l("dateWord.today") : Y(s),
    spoken: `${s.day} ${He(s.month)} ${s.year}`
  };
}
function dt(e) {
  return `${Ne(e.day)}/${Ne(e.month)}`;
}
function ot(e, n) {
  return e.year !== n.year ? `${Ce(e)} ${e.year} ${n.year}` : e.month !== n.month ? `${Ce(e)} ${e.year}` : `${e.day} ${He(e.month)} ${e.year}`;
}
function Q({
  label: e,
  onPress: n,
  onLongPress: a,
  disabled: r = !1,
  density: s = "regular",
  className: i,
  id: d,
  style: o,
  ref: m,
  children: c,
  ...h
}) {
  const { isPressed: p, pressProps: b } = M({ onPress: n, onLongPress: a, disabled: r }), f = [
    "mds-icon-button",
    s === "large" ? "mds-icon-button--large" : "",
    p ? "mds-icon-button--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: m,
      id: d,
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
const qi = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
], ze = [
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
function Nr({
  month: e,
  value: n,
  items: a,
  min: r,
  max: s,
  weekStart: i = 0,
  mode: d = "single",
  onChange: o,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = Ae(), g = ve(() => {
    const A = e.split("/");
    if (A.length === 2) {
      const E = Number.parseInt(A[1], 10), H = Number.parseInt(A[0], 10);
      if (Number.isFinite(E) && Number.isFinite(H) && H >= 1 && H <= 12)
        return { year: E, month: H };
    }
    return { year: f.year, month: f.month };
  }, [e, f.year, f.month]), k = ve(
    () => Ar(g.year, g.month, i),
    [g.year, g.month, i]
  ), x = d === "single" && typeof n == "string" ? n : void 0, v = d === "range" && n !== void 0 && typeof n != "string" ? n : void 0, y = k.flat().find((A) => A !== null)?.date, N = ["mds-month-grid", `mds-month-grid--${d}`, m].filter(Boolean).join(" "), w = l("month.srGrid", { month: l(Vt[g.month]), year: g.year }), j = (A) => {
    if (d === "single") {
      o?.(A.date);
      return;
    }
    if (d === "range") {
      if (v === void 0 || v.start === void 0 || v.end !== void 0) {
        o?.({ start: A.date });
        return;
      }
      if (ne(A.date) <= ne(v.start)) {
        o?.({ start: A.date });
        return;
      }
      o?.({ start: v.start, end: A.date });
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
      "aria-label": w,
      "data-month": `${String(g.month).padStart(2, "0")}/${g.year}`,
      onKeyDown: d === "view" ? void 0 : (A) => Br(A),
      ...b,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-month-days", role: "row", children: ze.map((A, E) => /* @__PURE__ */ t("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: l(ze[(E + i) % 7]) }, E)) }),
        k.map((A, E) => /* @__PURE__ */ t("div", { className: "mds-month-week", role: "row", children: A.map((H, L) => {
          if (!H)
            return /* @__PURE__ */ t("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, L);
          const I = H.date === y;
          return /* @__PURE__ */ t(
            wr,
            {
              day: H,
              selected: x === H.date,
              rangeStart: v?.start === H.date,
              rangeEnd: v?.end === H.date,
              inRange: v?.start !== void 0 && v?.end !== void 0 && ne(v.start) <= ne(H.date) && ne(H.date) <= ne(v.end),
              count: a?.[H.date] ?? 0,
              disabled: r !== void 0 && ne(H.date) < ne(r) || s !== void 0 && ne(H.date) > ne(s),
              focusable: I,
              mode: d,
              isToday: U(H) === U(f),
              onPick: j
            },
            H.date
          );
        }) }, E))
      ]
    }
  );
}
function wr({
  day: e,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: s,
  count: i,
  disabled: d,
  focusable: o,
  mode: m,
  isToday: c,
  onPick: h
}) {
  const p = m !== "view" && !d, { isPressed: b, pressProps: f } = M({
    onPress: () => h(e),
    disabled: !p
  }), g = Sr(e, c, i), k = [
    "mds-month-cell-button",
    n || a || r ? "mds-month-cell-button--selected" : "",
    s ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    c ? "mds-month-cell-button--today" : "",
    b ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), x = /* @__PURE__ */ u("span", { className: i >= 1 ? "mds-month-dots" : "mds-month-dots mds-month-dots--empty", "aria-hidden": "true", children: [
    i >= 1 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
    i >= 2 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
    i >= 3 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null
  ] }), v = /* @__PURE__ */ t("span", { className: "mds-month-mark", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) });
  return /* @__PURE__ */ t("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || s ? !0 : void 0, children: m === "view" ? /* @__PURE__ */ u("span", { className: "mds-month-cell-static", "data-day": e.date, children: [
    v,
    x
  ] }) : /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: k,
      "aria-label": g,
      disabled: d,
      tabIndex: o ? 0 : -1,
      "data-day": e.date,
      ...p ? f : {},
      children: [
        v,
        x
      ]
    }
  ) });
}
function Ar(e, n, a) {
  const r = tt(e, n), s = (new Date(Date.UTC(e, n - 1, 1)).getUTCDay() - a + 7) % 7, i = [];
  for (let o = 0; o < s; o += 1) i.push(null);
  for (let o = 1; o <= r; o += 1)
    i.push({ year: e, month: n, day: o, date: Y({ year: e, month: n, day: o }) });
  for (; i.length % 7 !== 0; ) i.push(null);
  const d = [];
  for (let o = 0; o < i.length; o += 7) d.push(i.slice(o, o + 7));
  return d;
}
function Sr(e, n, a) {
  let r = l("month.srCell", {
    day: e.day,
    month: l(Vt[e.month]),
    weekday: l(ze[Pr(e)])
  });
  return n && (r = l("month.srCellToday", { name: r, today: l("dateWord.today") })), a > 0 && (r = l("month.srCellCount", { name: r, counted: yt(a, vt.dayItems) })), r;
}
function Pr(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function Br(e) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = Mr(n.dataset.day);
  if (!a) return;
  e.preventDefault();
  const r = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : e.key === "ArrowUp" ? -7 : 7, s = Y(he(U(a) + r)), i = e.currentTarget.querySelector(`button[data-day="${s}"]`);
  i && !i.disabled && i.focus();
}
function Mr(e) {
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)))
    return { year: s, month: r, day: a };
}
const Yi = [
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
  variant: e = "primary",
  mode: n = "surface",
  size: a = "md",
  loading: r = !1,
  leading: s,
  trailing: i,
  onPress: d,
  onLongPress: o,
  disabled: m = !1,
  className: c,
  id: h,
  style: p,
  ref: b,
  children: f,
  ...g
}) {
  const { isPressed: k, pressProps: x } = M({
    onPress: d,
    onLongPress: o,
    disabled: m || r
  }), v = At(r), y = [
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
      ...x,
      type: "button",
      className: y,
      disabled: m,
      "aria-busy": r || void 0,
      children: [
        v ? /* @__PURE__ */ t("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : s ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: s }) : null,
        /* @__PURE__ */ t("span", { className: "mds-button-label", children: f }),
        i ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: i }) : null
      ]
    }
  );
}
const _i = [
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
function Se({
  label: e,
  onPress: n,
  loading: a = !1,
  disabled: r = !1,
  caption: s,
  onRetry: i,
  leading: d = !0,
  trailing: o,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = on(), g = f.keyboardHeight > 0 ? {
    bottom: `calc(${f.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, k = ["mds-action-bar", d ? "mds-action-bar--more" : "", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: p,
      id: c,
      style: { ...g, ...h },
      className: k,
      role: "group",
      "aria-label": e,
      ...b,
      children: [
        s ? /* @__PURE__ */ t(be, { variant: "text", onPress: i, className: "mds-action-bar-secondary", children: s }) : null,
        /* @__PURE__ */ t(
          be,
          {
            variant: "primary",
            onPress: n,
            loading: a,
            disabled: r,
            leading: o,
            className: "mds-action-bar-primary",
            children: e
          }
        )
      ]
    }
  );
}
const Ui = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function nt({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: s,
  className: i,
  id: d,
  style: o,
  ref: m,
  ...c
}) {
  return /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: d,
      style: o,
      className: ["mds-segmented", i].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      ...c,
      children: e.map((h) => /* @__PURE__ */ t(
        jr,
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
function jr({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: i } = M({ onPress: () => r(e.value), disabled: a }), d = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    s ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: d,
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
const Wi = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], Fe = /* @__PURE__ */ new Set();
function oe({
  label: e,
  variant: n = "detail",
  children: a,
  onDismiss: r,
  className: s,
  id: i,
  style: d,
  ref: o,
  ...m
}) {
  const c = V(null), [h, p] = S(0), [b, f] = S(!1), [g, k] = S(!1), x = V(0), v = V(0), y = V(0), N = V(null), w = V(r);
  _(() => {
    w.current = r;
  }, [r]);
  const j = ae(() => {
    N.current?.focus?.(), w.current();
  }, []), [A] = S(() => /* @__PURE__ */ Symbol("sheet")), [E] = S(() => (Fe.add(A), Fe.size >= 2 ? 2 : 1));
  _(
    () => () => {
      Fe.delete(A);
    },
    [A]
  );
  const H = () => {
    const C = c.current?.querySelector(".mds-sheet-panel");
    return C ? C.getBoundingClientRect().height * 0.3 : 0;
  }, L = ae(() => {
    if (g) return;
    N.current = document.activeElement ?? null, k(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : ($) => setTimeout(() => $(performance.now()), 0))(() => {
      const $ = c.current?.querySelector(".mds-sheet-panel");
      if (!$) {
        j();
        return;
      }
      const X = getComputedStyle($).transitionDuration, F = X && X !== "0s" && X !== "";
      if ($.style.transform = "translateY(100%)", !F) {
        j();
        return;
      }
      const Z = (W) => {
        W.propertyName === "transform" && ($.removeEventListener("transitionend", Z), j());
      };
      $.addEventListener("transitionend", Z);
    });
  }, [g, j]), I = (C) => {
    if (!b) return;
    const $ = performance.now(), X = $ - y.current;
    X > 0 && (x.current = (C.clientY - v.current) / X), v.current = C.clientY, y.current = $, p(Math.max(0, C.clientY - P.current));
  }, P = V(0), T = (C) => {
    const $ = C.target, X = c.current?.querySelector(".mds-sheet-body");
    if (!(X?.contains($) && X && X.scrollTop > 0)) {
      if (g) {
        const Z = c.current?.querySelector(".mds-sheet-panel");
        Z && (Z.style.transform = h ? `translateY(${h}px)` : ""), k(!1);
      }
      x.current = 0, v.current = C.clientY, y.current = performance.now(), f(!0), C.currentTarget.setPointerCapture?.(C.pointerId);
    }
  }, R = () => {
    if (!b) return;
    f(!1);
    const C = h > H(), $ = x.current > 0.6;
    C || $ ? L() : p(0);
  };
  _(() => {
    const C = ($) => {
      $.key === "Escape" && L();
    };
    return window.addEventListener("keydown", C), () => window.removeEventListener("keydown", C);
  }, [L]);
  const z = [
    "mds-sheet",
    n === "form" ? "mds-sheet--form" : "",
    E === 2 ? "mds-sheet--stacked" : "",
    b ? "mds-sheet--dragging" : "",
    g ? "mds-sheet--closing" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: (C) => {
        c.current = C, typeof o == "function" ? o(C) : o && (o.current = C);
      },
      id: i,
      style: d,
      className: z,
      "data-ds-sheet-level": String(E),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": e,
      ...m,
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-sheet-scrim",
            onClick: () => L(),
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
                  onPointerDown: (C) => {
                    P.current = C.clientY - h, T(C);
                  },
                  onPointerMove: I,
                  onPointerUp: R,
                  onPointerCancel: R,
                  children: [
                    /* @__PURE__ */ t("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                    /* @__PURE__ */ t("header", { className: "mds-sheet-header", children: /* @__PURE__ */ t("h2", { className: "mds-sheet-title mds-type-title-section", children: e }) })
                  ]
                }
              ),
              /* @__PURE__ */ t("div", { className: "mds-sheet-close", children: /* @__PURE__ */ t(Q, { label: e, onPress: L, children: /* @__PURE__ */ t(Pt, {}) }) }),
              /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: a })
            ]
          }
        )
      ]
    }
  );
}
const Gi = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked"
], Lt = ["day", "week", "month"];
function Hr({
  value: e,
  items: n = Lt,
  max: a,
  weekStart: r = 0,
  onChange: s,
  className: i,
  id: d,
  style: o,
  ref: m,
  ...c
}) {
  const [h, p] = S(!1), b = $e(e, r), f = Ae(), g = It(b, r, f), k = it(b, r, 1), x = de(a), v = x !== void 0 && U(je(k)) > U(x), y = b.size === "day" || b.size === "week" || b.size === "month" ? vr(b.size, r, f) : void 0, N = y !== void 0 && !yr(b, y), w = ["mds-period-switcher", i].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: m, id: d, style: o, className: w, "data-size": b.size, ...c, children: [
    /* @__PURE__ */ t(
      Q,
      {
        label: l(lt(b.size, -1)),
        onPress: () => s?.(it(b, r, -1)),
        children: /* @__PURE__ */ t(Bn, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ t(Tr, { text: g.text }) : /* @__PURE__ */ t(
      Cr,
      {
        name: l("period.srName", { spoken: g.spoken }),
        text: g.text,
        onOpen: () => p(!0)
      }
    ),
    /* @__PURE__ */ t(
      Q,
      {
        label: l(lt(b.size, 1)),
        onPress: () => s?.(k),
        disabled: v,
        children: /* @__PURE__ */ t(Ke, { size: 24 })
      }
    ),
    N && y ? /* @__PURE__ */ t(
      be,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        onPress: () => s?.(y),
        children: l(Vr(b.size))
      }
    ) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: g.spoken }),
    h && n.length > 1 ? /* @__PURE__ */ t(
      Zr,
      {
        value: b,
        items: n,
        weekStart: r,
        onResize: (j) => {
          s?.(j), p(!1);
        },
        onDismiss: () => p(!1)
      }
    ) : null
  ] });
}
function Cr({
  name: e,
  text: n,
  onOpen: a
}) {
  const { isPressed: r, pressProps: s } = M({ onPress: a }), i = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("button", { type: "button", className: i, "aria-label": e, ...s, children: [
    /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: n }, n),
    /* @__PURE__ */ t(St, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function Tr({ text: e }) {
  return /* @__PURE__ */ t("span", { className: "mds-period-label", children: /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: e }, e) });
}
function Zr({
  value: e,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: s
}) {
  const [i, d] = S(!1), o = Lt.filter((m) => n.includes(m)).map((m) => ({
    value: m,
    label: l(Ir(m))
  }));
  return /* @__PURE__ */ u(oe, { label: l("period.sheetTitle"), onDismiss: s, children: [
    o.length > 1 ? /* @__PURE__ */ t(
      nt,
      {
        label: l("period.sizeGroup"),
        leading: o,
        value: e.size === "custom" ? "" : e.size,
        onChange: (m) => {
          r($e({ size: m, start: e.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ t($r, { armed: i, onArm: () => d(!0) }) : null,
    i ? /* @__PURE__ */ t(Se, { label: l("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function $r({ armed: e, onArm: n }) {
  const { isPressed: a, pressProps: r } = M({ onPress: n }), s = [
    "mds-period-custom",
    e ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", className: s, "aria-pressed": e, ...r, children: /* @__PURE__ */ t("span", { className: "mds-period-custom-text mds-type-body-strong", children: l("period.custom") }) });
}
function Ir(e) {
  return e === "day" ? "period.day" : e === "week" ? "period.week" : e === "month" ? "period.month" : "period.custom";
}
function lt(e, n) {
  return e === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : e === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : e === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function Vr(e) {
  return e === "week" ? "period.thisWeek" : e === "month" ? "period.thisMonth" : "period.today";
}
const Qi = [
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
function Ft({ label: e, value: n, min: a, max: r, onChange: s, onDismiss: i }) {
  const [d, o] = S(() => {
    const c = de(n) ?? Ae();
    return { size: "month", start: `01/${String(c.month).padStart(2, "0")}/${c.year}` };
  }), m = d.start.slice(3);
  return /* @__PURE__ */ u(oe, { label: e, onDismiss: i, children: [
    /* @__PURE__ */ t(Hr, { items: ["month"], value: d, onChange: o }),
    /* @__PURE__ */ t(
      Nr,
      {
        className: "mds-date-sheet-grid",
        month: m,
        mode: "single",
        weekStart: 0,
        value: Lr(n, m) ? n : void 0,
        min: a,
        max: r,
        onChange: (c) => typeof c == "string" && s?.(c)
      },
      m
    )
  ] });
}
function Lr(e, n) {
  const a = de(e);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function Ki({
  label: e,
  value: n,
  min: a,
  max: r,
  onChange: s,
  optional: i = !1,
  disabled: d = !1,
  state: o = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const [f, g] = S(!1), k = [
    "mds-date-field",
    o === "error" ? "mds-date-field--error" : "",
    d ? "mds-date-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), x = n !== void 0 ? It({ size: "day", start: n }, 0).spoken : void 0, v = x !== void 0 ? l("datePicker.srName", { label: e, date: x }) : e;
  return /* @__PURE__ */ u("span", { ref: p, id: c, style: h, className: k, ...b, children: [
    /* @__PURE__ */ t("span", { className: "mds-date-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Fr,
      {
        name: v,
        text: n,
        disabled: d,
        error: o === "error",
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        optional: i,
        onClearValue: () => s?.(void 0)
      }
    ),
    o === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-field-error mds-type-caption", children: l("dateQuick.choose") }) : null,
    f ? /* @__PURE__ */ t(
      Ft,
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
function Fr({
  name: e,
  text: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  optional: d,
  onClearValue: o
}) {
  const { isPressed: m, pressProps: c } = M({ onPress: s, disabled: a }), h = [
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
    d && i ? /* @__PURE__ */ t(Q, { label: l("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ t(we, { size: 20 }) }) : null
  ] });
}
const Xi = [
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
function De(e) {
  if (!e) return Number.NaN;
  const n = e.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s) ? Number.NaN : s * 1e4 + r * 100 + a;
}
function Ji({
  label: e,
  value: n,
  items: a,
  min: r,
  max: s,
  onChange: i,
  disabled: d = !1,
  state: o = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const [f, g] = S(!1), k = a.some((N) => N.value === n), x = n !== void 0 && !k ? n : void 0, v = (N) => {
    const w = De(N), j = De(r), A = De(s);
    return !!(Number.isFinite(w) && Number.isFinite(j) && w < j || Number.isFinite(w) && Number.isFinite(A) && w > A);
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
            Dr,
            {
              item: N,
              selected: N.value === n,
              disabled: d || v(N.value),
              onChange: i
            },
            N.value
          )),
          /* @__PURE__ */ t(
            Er,
            {
              customDate: x,
              disabled: d,
              onChange: i,
              onOpenSheet: () => g(!0)
            }
          )
        ] }),
        o === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-quick-error mds-type-caption", children: l("dateQuick.choose") }) : null,
        f ? /* @__PURE__ */ t(
          Ft,
          {
            label: l("dateQuick.other"),
            value: x,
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
function Dr({
  item: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: i } = M({ onPress: () => r?.(e.value), disabled: a }), d = [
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
      className: d,
      "aria-checked": n,
      "aria-label": l("dateQuick.chipName", { label: e.label, value: e.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...i,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
    }
  );
}
function Er({
  customDate: e,
  disabled: n,
  onChange: a,
  onOpenSheet: r
}) {
  const s = e !== void 0, { isPressed: i, pressProps: d } = M({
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
      "aria-label": s ? e : l("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...d,
      children: s ? /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: e }) : /* @__PURE__ */ u(q, { children: [
        /* @__PURE__ */ t(Ct, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: l("dateQuick.other") })
      ] })
    }
  );
}
const ed = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function Rr(e) {
  return e < 10 ? `0${e}` : String(e);
}
function Dt(e) {
  const n = Math.max(0, Math.min(1439, Math.round(e))), a = Math.floor(n / 60), r = n % 60, s = a < 12, d = `${a % 12 === 0 ? 12 : a % 12}:${Rr(r)}`;
  return {
    text: `${d} ${l(s ? "time.am" : "time.pm")}`,
    spoken: `${d} ${l(s ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const ct = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function td({
  label: e,
  value: n,
  step: a = 15,
  min: r,
  max: s,
  onChange: i,
  disabled: d = !1,
  state: o = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const [f, g] = S(!1), k = n !== void 0 ? Dt(n) : void 0, x = [
    "mds-time-field",
    o === "error" ? "mds-time-field--error" : "",
    d ? "mds-time-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { ref: p, id: c, style: h, className: x, ...b, children: [
    /* @__PURE__ */ t("span", { className: "mds-time-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Or,
      {
        label: e,
        formatted: k,
        disabled: d,
        error: o === "error",
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    o === "error" ? /* @__PURE__ */ t("span", { className: "mds-time-field-error mds-type-caption", children: l("timePicker.choose") }) : null,
    f ? /* @__PURE__ */ t(
      zr,
      {
        label: e,
        value: n,
        step: a,
        min: r,
        max: s,
        onApply: (v) => {
          i?.(v), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function Or({
  label: e,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  onClearValue: d
}) {
  const { isPressed: o, pressProps: m } = M({ onPress: s, disabled: a }), c = n ? l("timePicker.srName", { label: e, time: n.spoken }) : e, h = [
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
          /* @__PURE__ */ t(Je, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    i ? /* @__PURE__ */ t(Q, { label: l("sr.clear"), disabled: a, onPress: d, children: /* @__PURE__ */ t(we, { size: 20 }) }) : null
  ] });
}
function zr({
  label: e,
  value: n,
  step: a,
  min: r,
  max: s,
  onApply: i,
  onDismiss: d
}) {
  const [o, m] = S(n), [c, h] = S(n !== void 0 && n >= 720 ? "pm" : "am"), p = o !== void 0 ? Dt(o) : void 0, b = c === "am", f = qr(a), g = (y) => (r === void 0 || y >= r) && (s === void 0 || y <= s), k = (y) => f.some((N) => g(Ee(y, N, b))), x = (y) => ct.some((N) => g(Ee(N, y, b))), v = () => {
    o !== void 0 && i(o);
  };
  return /* @__PURE__ */ u(oe, { variant: "form", label: e, onDismiss: d, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-time-sheet-value mds-type-number-lg", children: p ? p.text : l("money.missing") }) }),
    /* @__PURE__ */ t(
      nt,
      {
        label: l("time.periodGroup"),
        leading: [
          { value: "am", label: l("time.am") },
          { value: "pm", label: l("time.pm") }
        ],
        value: c,
        onChange: (y) => {
          if (h(y === "pm" ? "pm" : "am"), o === void 0) return;
          const N = Math.floor(o / 60), w = N % 12 === 0 ? 12 : N % 12, j = y === "pm" ? 12 : 0, A = w % 12 + j;
          m(A * 60 + o % 60);
        }
      }
    ),
    /* @__PURE__ */ t(
      mt,
      {
        title: l("time.hour"),
        options: ct.map((y) => ({
          value: String(y),
          label: String(y),
          disabled: !k(y)
        })),
        selected: o === void 0 ? void 0 : String(Math.floor(o / 60) % 12 === 0 ? 12 : Math.floor(o / 60) % 12),
        onChange: (y) => {
          const N = Number.parseInt(y, 10), w = o === void 0 ? 0 : o % 60;
          m(Ee(N, w, b));
        }
      }
    ),
    /* @__PURE__ */ t(
      mt,
      {
        title: l("time.minutes"),
        options: f.map((y) => ({
          value: String(y),
          label: y < 10 ? `0${y}` : String(y),
          disabled: !x(y)
        })),
        selected: o === void 0 ? void 0 : String(o % 60),
        onChange: (y) => {
          const N = Number.parseInt(y, 10), w = o === void 0 ? 12 : Math.floor(o / 60);
          m(w * 60 + N);
        }
      }
    ),
    /* @__PURE__ */ t(Se, { label: l("timePicker.apply"), onPress: v, disabled: o === void 0, leading: !0 })
  ] });
}
function Ee(e, n, a) {
  return (e % 12 + (a ? 0 : 12)) * 60 + n;
}
function qr(e) {
  const n = e > 0 && 60 % e === 0 ? e : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function mt({
  title: e,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ u("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ t("span", { className: "mds-time-slot-title mds-type-label-strong", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": e, children: n.map((s) => /* @__PURE__ */ t(
      Yr,
      {
        option: s,
        selected: s.value === a,
        onChange: r
      },
      s.value
    )) })
  ] });
}
function Yr({
  option: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = M({ onPress: () => a(e.value), disabled: e.disabled }), i = [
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
const nd = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function _r(e) {
  return e === 1 ? l("duration.hourOne") : e === 2 ? l("duration.hourTwo") : `${e} ${e >= 3 && e <= 10 ? l("duration.hourFew") : l("duration.hourMany")}`;
}
function Ur(e) {
  return e === 1 ? l("duration.minuteOne") : e === 2 ? l("duration.minuteTwo") : `${e} ${e >= 3 && e <= 10 ? l("duration.minuteFew") : l("duration.minuteMany")}`;
}
function qe(e) {
  const n = Math.max(0, Math.min(1440, Math.round(e))), a = Math.floor(n / 60), r = n % 60, s = [];
  return a > 0 && s.push(_r(a)), r === 30 && a > 0 ? s.push(l("duration.half")) : r > 0 && s.push(`${a > 0 ? l("duration.and") : ""}${Ur(r)}`), s.join(" ");
}
const Wr = [15, 30, 45, 60, 90, 120, 180, 240];
function ad({
  label: e,
  value: n,
  min: a = 15,
  max: r = 720,
  step: s = 15,
  onChange: i,
  disabled: d = !1,
  className: o,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const [b, f] = S(!1), g = [
    "mds-duration-field",
    d ? "mds-duration-field--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { ref: h, id: m, style: c, className: g, ...p, children: [
    /* @__PURE__ */ t("span", { className: "mds-duration-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Gr,
      {
        label: e,
        text: n !== void 0 ? qe(n) : void 0,
        disabled: d,
        onOpen: () => f(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    b ? /* @__PURE__ */ t(
      Qr,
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
function Gr({
  label: e,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: s,
  onClearValue: i
}) {
  const { isPressed: d, pressProps: o } = M({ onPress: r, disabled: a }), m = n ? l("durationPicker.srName", { label: e, duration: n }) : e, c = [
    "mds-text-field-input",
    "mds-picker-field-box",
    d ? "mds-picker-field-box--pressed" : ""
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
    s ? /* @__PURE__ */ t(Q, { label: l("sr.clear"), disabled: a, onPress: i, children: /* @__PURE__ */ t(we, { size: 20 }) }) : null
  ] });
}
function Qr({
  label: e,
  value: n,
  min: a,
  max: r,
  step: s,
  onApply: i,
  onDismiss: d
}) {
  const [o, m] = S(n), c = o !== void 0 ? qe(o) : void 0;
  return /* @__PURE__ */ u(oe, { label: e, onDismiss: d, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: c ?? l("money.missing") }) }),
    /* @__PURE__ */ t("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": l("duration.common"), children: Wr.map((h) => /* @__PURE__ */ t(
      Kr,
      {
        label: qe(h),
        selected: o === h,
        onChange: () => m(h)
      },
      h
    )) }),
    /* @__PURE__ */ u("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ t("span", { className: "mds-duration-other-title mds-type-label-strong", children: l("duration.other") }),
      /* @__PURE__ */ t(
        br,
        {
          label: l("duration.other"),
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
      Se,
      {
        label: l("durationPicker.apply"),
        onPress: () => o !== void 0 && i(o),
        disabled: o === void 0,
        leading: !0
      }
    )
  ] });
}
function Kr({
  label: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = M({ onPress: a }), i = [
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
const rd = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function Ie({
  label: e,
  trailing: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...d
}) {
  return /* @__PURE__ */ u(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-empty-state", a].filter(Boolean).join(" "),
      ...d,
      children: [
        /* @__PURE__ */ t("p", { className: "mds-empty-state-sentence", children: e }),
        n ? /* @__PURE__ */ t("div", { className: "mds-empty-state-action", children: n }) : null
      ]
    }
  );
}
const sd = ["default", "withAction"], Xr = {
  done: aa,
  waiting: sa
};
function Jr(e) {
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
  id: d,
  style: o,
  ref: m,
  ...c
}) {
  const h = r === "done" || r === "waiting" ? Xr[r] : null, p = s ? void 0 : a ? Jr(a) : void 0, b = [
    "mds-entity-mark",
    `mds-entity-mark--${e}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { ref: m, id: d, style: o, className: b, "aria-hidden": "true", ...c, children: [
    s ?? (p ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-initial", children: p }) : null),
    h ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ t(h, { size: 14 }) }) : null
  ] });
}
const id = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImageRule"
];
function ut(e) {
  return e != null && typeof e != "string";
}
function xe({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: s,
  trailing: i,
  onPress: d,
  landed: o = !1,
  disabled: m = !1,
  className: c,
  id: h,
  style: p,
  ref: b,
  ...f
}) {
  const { isPressed: g, pressProps: k } = M({ onPress: () => d?.(), disabled: m }), x = d !== void 0, v = [
    "mds-object-row",
    ut(e) ? "mds-object-row--icon" : "",
    g ? "mds-object-row--pressed" : "",
    o ? "mds-object-row--landed" : "",
    m ? "mds-object-row--disabled" : "",
    x ? "" : "mds-object-row--passive",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    x ? "button" : "div",
    {
      ref: b,
      id: h,
      style: p,
      type: x ? "button" : void 0,
      className: v,
      disabled: x ? m : void 0,
      ...x ? k : {},
      ...f,
      children: [
        ut(e) ? (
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
const dd = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function B({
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
const od = ["body", "caption", "hero", "mark"], es = [0, 1, 2];
function ld({
  label: e,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: s = !1,
  onChange: i,
  disabled: d = !1,
  state: o = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const [f, g] = S(!1), k = [
    "mds-party-field",
    o === "error" ? "mds-party-field--error" : "",
    d ? "mds-party-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), x = n !== void 0 ? l("party.srName", { label: e, name: n.label }) : l("party.srNone", { label: e });
  return /* @__PURE__ */ u("span", { ref: p, id: c, style: h, className: k, ...b, children: [
    /* @__PURE__ */ t("span", { className: "mds-party-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      ts,
      {
        name: x,
        party: n,
        disabled: d,
        error: o === "error",
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    o === "error" ? /* @__PURE__ */ t("span", { className: "mds-party-field-error mds-type-caption", children: l("party.choose") }) : null,
    f ? /* @__PURE__ */ t(
      ns,
      {
        label: e,
        value: n,
        items: a,
        mode: r,
        loading: s,
        onPick: (v) => {
          i?.(v), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function ts({
  name: e,
  party: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  onClearValue: d
}) {
  const { isPressed: o, pressProps: m } = M({ onPress: s, disabled: a }), c = [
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
    i ? /* @__PURE__ */ t(Q, { label: l("sr.clear"), disabled: a, onPress: d, children: /* @__PURE__ */ t(we, { size: 20 }) }) : null
  ] });
}
function ns({
  label: e,
  value: n,
  items: a,
  mode: r,
  loading: s,
  onPick: i,
  onDismiss: d
}) {
  const [o, m] = S(""), c = V(null);
  _(() => {
    c.current?.querySelector("input")?.focus();
  }, []);
  const h = o.trim().toLowerCase(), p = h ? a.filter((k) => k.label.toLowerCase().includes(h)) : a, b = h && a.some((k) => k.label.trim().toLowerCase() === h), f = o.trim(), g = f !== "" && !b;
  return /* @__PURE__ */ t(oe, { label: e, onDismiss: d, children: /* @__PURE__ */ u("div", { ref: c, className: "mds-party-sheet", children: [
    /* @__PURE__ */ t(
      dr,
      {
        label: e,
        placeholder: l("search.in", { area: e }),
        value: o,
        onChange: m
      }
    ),
    s ? /* @__PURE__ */ t("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: es.map((k) => /* @__PURE__ */ u("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ t(B, { variant: "mark" }),
      /* @__PURE__ */ u("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ t(B, { variant: "body" }),
        /* @__PURE__ */ t(B, { variant: "caption" })
      ] })
    ] }, k)) }) : p.length === 0 && !g ? a.length === 0 ? /* @__PURE__ */ t(Ie, { label: l("party.empty") }) : null : /* @__PURE__ */ u("div", { className: "mds-party-rows", role: "listbox", "aria-label": e, children: [
      g ? /* @__PURE__ */ t(
        rs,
        {
          name: f,
          role: r,
          onPick: () => i({ value: f, label: f })
        }
      ) : null,
      p.map((k) => /* @__PURE__ */ t(
        as,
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
function as({
  party: e,
  selected: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = M({ onPress: a }), i = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("div", { className: i, role: "option", "aria-selected": n, children: /* @__PURE__ */ t(
    xe,
    {
      label: e.label,
      caption: e.caption,
      leading: e.label,
      value: e.debt !== void 0 ? /* @__PURE__ */ t(K, { value: e.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ t(ge, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...s
    }
  ) });
}
function rs({
  name: e,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = M({ onPress: a }), i = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), d = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", o = l("party.add", { name: e, role: l(d) }), m = l("party.srAdd", { name: e, role: l(d) });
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
const cd = [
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
function md({
  label: e,
  items: n,
  value: a,
  direction: r = "out",
  onChange: s,
  disabled: i = !1,
  state: d = "idle",
  className: o,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const [b, f] = S(!1), g = [
    "mds-fund-picker",
    d === "error" ? "mds-fund-picker--error" : "",
    i ? "mds-fund-picker--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: h, id: m, style: c, className: g, "data-count": n.length, ...p, children: [
    n.length === 1 ? /* @__PURE__ */ t(ss, { fund: n[0], direction: r, disabled: i, onOpen: () => f(!0) }) : n.length <= 4 ? /* @__PURE__ */ t(
      is,
      {
        label: e,
        items: n,
        value: a,
        disabled: i,
        onChange: s
      }
    ) : /* @__PURE__ */ t(q, { children: /* @__PURE__ */ t(
      os,
      {
        label: e,
        fund: n.find((k) => k.value === a),
        disabled: i,
        onOpen: () => f(!0)
      }
    ) }),
    d === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-picker-error mds-type-caption", children: l("fund.choose") }) : null,
    b ? /* @__PURE__ */ t(
      ls,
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
function ss({
  fund: e,
  direction: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: i } = M({ onPress: r, disabled: a }), d = [
    "mds-fund-single",
    s ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("button", { type: "button", className: d, disabled: a, ...i, children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: e.leading }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-prefix mds-type-label", children: l(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-name mds-type-body-strong", children: e.label })
  ] });
}
function is({
  label: e,
  items: n,
  value: a,
  disabled: r,
  onChange: s
}) {
  const { hidden: i } = ie();
  return /* @__PURE__ */ u("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-chips-label mds-type-label", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": e, children: n.map((d) => /* @__PURE__ */ t(
      ds,
      {
        fund: d,
        selected: d.value === a,
        hidden: i,
        disabled: r,
        onChange: () => s?.(d.value)
      },
      d.value
    )) })
  ] });
}
function ds({
  fund: e,
  selected: n,
  hidden: a,
  disabled: r,
  onChange: s
}) {
  const { isPressed: i, pressProps: d } = M({ onPress: s, disabled: r || e.disabled }), o = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let m = e.label;
  if (e.balance !== void 0) {
    const c = G(e.balance, { hidden: a, texts: D() });
    m = l("fund.srChip", { name: m, balance: c.aria });
  }
  return e.disabled && (m = l("fund.srChipDisabled", { name: m })), /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      role: "radio",
      className: o,
      "aria-checked": n,
      "aria-label": m,
      disabled: r || e.disabled,
      "data-ds-exempt": "",
      ...d,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: e.leading }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: e.label }),
        e.balance !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ t(K, { value: e.balance }) }) : null
      ]
    }
  );
}
function os({
  label: e,
  fund: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: i } = M({ onPress: r, disabled: a }), d = [
    "mds-text-field-input",
    "mds-picker-field-box",
    s ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ t("button", { type: "button", className: d, "aria-label": e, disabled: a, ...i, children: n ? /* @__PURE__ */ u(q, { children: [
      /* @__PURE__ */ t("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function ls({
  label: e,
  items: n,
  value: a,
  onPick: r,
  onDismiss: s
}) {
  return /* @__PURE__ */ t(oe, { label: e, onDismiss: s, children: /* @__PURE__ */ t("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": e, children: n.map((i) => {
    const d = i.disabled;
    return /* @__PURE__ */ t(
      xe,
      {
        label: i.label,
        leading: i.leading,
        value: i.balance !== void 0 ? /* @__PURE__ */ t(K, { value: i.balance }) : void 0,
        trailing: i.value === a ? /* @__PURE__ */ t(ge, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: d,
        onPress: d ? void 0 : () => r(i.value)
      },
      i.value
    );
  }) }) });
}
const ud = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function cs({
  label: e,
  caption: n,
  value: a,
  onPress: r,
  onDismiss: s,
  className: i,
  id: d,
  style: o,
  ref: m,
  ...c
}) {
  const h = V(null);
  return _(() => {
    h.current?.focus();
  }, []), /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: d,
      style: o,
      className: ["mds-confirm-sheet", i].filter(Boolean).join(" "),
      ...c,
      children: /* @__PURE__ */ u(
        oe,
        {
          label: e,
          onDismiss: s,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ u("div", { className: "mds-confirm-sheet-head", children: [
              /* @__PURE__ */ t("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ t(jt, {}) }),
              /* @__PURE__ */ t("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: e }),
              /* @__PURE__ */ t("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ u("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ t(
                be,
                {
                  ref: h,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: s,
                  children: l("button.back")
                }
              ),
              /* @__PURE__ */ t(be, { variant: "danger", className: "mds-confirm-sheet-confirm", onPress: r, children: a })
            ] })
          ]
        }
      )
    }
  );
}
const hd = [
  "default",
  "focused",
  "pressed"
], ms = {
  done: Bt,
  waiting: Rn,
  problem: Xe,
  info: qn
}, us = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function re({
  tone: e,
  label: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...d
}) {
  const o = e === "neutral" ? null : ms[e], m = ["mds-status-badge", `mds-status-badge--${e}`, a].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("span", { ref: i, id: r, style: s, className: m, ...d, children: /* @__PURE__ */ u("span", { className: "mds-status-badge-content", children: [
    o ? /* @__PURE__ */ t(o, { size: 14 }) : null,
    /* @__PURE__ */ t("span", { className: "mds-status-badge-label", children: n ?? l(us[e]) })
  ] }, e) });
}
const pd = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel"
], hs = 5 * 1024 * 1024, ps = "image/jpeg,image/png,image/webp", fs = ["image/jpeg", "image/png", "image/webp"], bs = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function fd({
  label: e,
  items: n,
  max: a = 6,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: d,
  id: o,
  style: m,
  ref: c,
  ...h
}) {
  const [p, b] = S([]), [f, g] = S(void 0), [k, x] = S(void 0), [v, y] = S(void 0), N = V(null), w = ["mds-photo-uploader", s ? "mds-photo-uploader--disabled" : "", d].filter(Boolean).join(" "), j = V(""), [A, E] = S(""), H = (P) => {
    if (!P || P.length === 0) return;
    const T = [], R = [];
    for (const z of Array.from(P)) {
      if (z.size > hs) {
        T.includes("photo.tooBig") || T.push("photo.tooBig");
        continue;
      }
      if (!fs.includes(z.type)) {
        T.includes("photo.badType") || T.push("photo.badType");
        continue;
      }
      if (n.length + R.length >= a) {
        T.includes("photo.tooMany") || T.push("photo.tooMany");
        continue;
      }
      R.push({ value: `${z.name}-${z.size}`, url: URL.createObjectURL(z), state: "uploading" });
    }
    R.length > 0 ? (b(T.filter((z) => z !== "photo.tooMany" || R.length === 0)), j.current = l("photo.srUploading"), E(j.current), r?.([...n, ...R]), T.length > 0 && b(T)) : b(T);
  }, L = (P, T) => {
    const R = n.findIndex(($) => $.value === P), z = R + T;
    if (R < 0 || z < 0 || z >= n.length) return n;
    const C = [...n];
    return [C[R], C[z]] = [C[z], C[R]], C;
  }, I = n.find((P) => P.value === f);
  return /* @__PURE__ */ u("div", { ref: c, id: o, style: m, className: w, ...h, children: [
    /* @__PURE__ */ u("div", { className: "mds-photo-grid", role: "list", "aria-label": e, children: [
      n.length < a ? /* @__PURE__ */ t(
        gs,
        {
          disabled: s,
          onOpen: () => N.current?.click()
        }
      ) : null,
      n.map((P, T) => /* @__PURE__ */ t(
        ks,
        {
          item: P,
          index: T,
          total: n.length,
          disabled: s,
          dragging: v === P.value,
          onMenu: () => g(P.value),
          onRetry: () => r?.(
            n.map((R) => R.value === P.value ? { ...R, state: "uploading" } : R)
          ),
          onDragStart: () => y(P.value),
          onDragOver: (R) => {
            if (R !== P.value) {
              const z = n.findIndex(($) => $.value === P.value), C = n.findIndex(($) => $.value === R);
              if (z >= 0 && C >= 0) {
                const $ = [...n];
                [$[z], $[C]] = [$[C], $[z]], r?.($);
              }
            }
          },
          onDragEnd: () => y(void 0)
        },
        P.value
      ))
    ] }),
    p.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: p.map((P) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: l(bs[P]) }, P)) }) : null,
    i === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: l("photo.needOne") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: A }),
    /* @__PURE__ */ t(
      "input",
      {
        ref: N,
        type: "file",
        accept: ps,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: s,
        onChange: (P) => {
          H(P.target.files), P.target.value = "";
        }
      }
    ),
    I ? /* @__PURE__ */ t(oe, { label: e, onDismiss: () => g(void 0), children: /* @__PURE__ */ u("div", { className: "mds-photo-menu", role: "menu", "aria-label": e, children: [
      Re(I, n) > 0 ? /* @__PURE__ */ t(Pe, { label: l("photo.makeCover"), onPress: () => {
        r?.([I, ...n.filter((P) => P.value !== I.value)]), g(void 0);
      } }) : null,
      Re(I, n) > 0 ? /* @__PURE__ */ t(Pe, { label: l("photo.moveEarlier"), onPress: () => {
        r?.(L(I.value, -1)), g(void 0);
      } }) : null,
      Re(I, n) < n.length - 1 ? /* @__PURE__ */ t(Pe, { label: l("photo.moveLater"), onPress: () => {
        r?.(L(I.value, 1)), g(void 0);
      } }) : null,
      /* @__PURE__ */ t(Pe, { label: l("photo.delete"), danger: !0, onPress: () => {
        x(I.value), g(void 0);
      } })
    ] }) }) : null,
    k ? /* @__PURE__ */ t(
      cs,
      {
        label: l("photo.confirmTitle"),
        caption: l("photo.confirmCaption"),
        value: l("photo.delete"),
        onPress: () => {
          r?.(n.filter((P) => P.value !== k)), x(void 0);
        },
        onDismiss: () => x(void 0)
      }
    ) : null
  ] });
}
function Re(e, n) {
  return n.findIndex((a) => a.value === e.value);
}
function gs({ disabled: e, onOpen: n }) {
  const { isPressed: a, pressProps: r } = M({ onPress: n, disabled: e }), s = [
    "mds-photo-tile",
    "mds-photo-add",
    a ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: s,
      "aria-label": l("photo.add"),
      disabled: e,
      "data-ds-check": "photo-uploader",
      ...r,
      children: [
        /* @__PURE__ */ t(Tt, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-photo-add-label mds-type-caption-strong", children: l("photo.add") })
      ]
    }
  );
}
function ks({
  item: e,
  index: n,
  total: a,
  disabled: r,
  dragging: s,
  onMenu: i,
  onRetry: d,
  onDragStart: o,
  onDragOver: m,
  onDragEnd: c
}) {
  const h = n === 0, p = e.state === "uploading", b = e.state === "failed", f = h ? l("photo.srTileCover", { index: n + 1, total: a, cover: l("photo.cover") }) : l("photo.srTile", { index: n + 1, total: a }), { pressProps: g } = M({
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
      const x = document.createElement("span");
      x.className = "mds-visually-hidden", x.setAttribute("role", "alert"), x.textContent = l("photo.srFailed"), document.body.appendChild(x);
      const v = window.setTimeout(() => x.remove(), 100);
      return () => {
        window.clearTimeout(v), x.remove();
      };
    }
  }, [b]), /* @__PURE__ */ u(
    "div",
    {
      className: k,
      role: "listitem",
      "aria-label": b ? l("photo.srTileFailed", { name: f }) : f,
      onPointerOver: s ? (x) => {
        const v = x.currentTarget.dataset.photo;
        v && m(v);
      } : void 0,
      "data-photo": e.value,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-photo-frame", ...s ? {} : g, onPointerUp: s ? c : void 0, children: e.url ? /* @__PURE__ */ t("img", { src: e.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ t("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        h ? /* @__PURE__ */ t("span", { className: "mds-photo-cover", children: /* @__PURE__ */ t(re, { tone: "neutral", label: l("photo.cover") }) }) : null,
        !p && !b ? /* @__PURE__ */ t("span", { className: "mds-photo-more", children: /* @__PURE__ */ t(Q, { label: l("photo.more"), onPress: i, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Mt, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        b ? /* @__PURE__ */ t("span", { className: "mds-photo-retry", children: /* @__PURE__ */ t(Q, { label: l("photo.retry"), onPress: d, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Wn, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function Pe({ label: e, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: s } = M({ onPress: a }), i = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", role: "menuitem", className: i, ...s, children: /* @__PURE__ */ t("span", { className: "mds-photo-menu-label mds-type-body-strong", children: e }) });
}
const bd = [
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
], ht = 60, xs = 50, vs = [0.4, 0.7, 1, 0.6, 0.35];
function gd({
  value: e,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: s = !1,
  supported: i = !0,
  className: d,
  id: o,
  style: m,
  ref: c,
  ...h
}) {
  const [p, b] = S(!1), [f, g] = S(0), [k, x] = S(!0), [v, y] = S(void 0), N = V(null), w = ["mds-voice-input", r ? "mds-voice-input--disabled" : "", d].filter(Boolean).join(" "), [j, A] = S("");
  _(() => {
    if (!p) return;
    const P = window.setInterval(() => {
      g((T) => T + 1 >= ht ? (b(!1), y(l("voice.endedAtMinute")), A(l("voice.endedAtMinute")), ht) : T + 1);
    }, 1e3);
    return () => window.clearInterval(P);
  }, [p]), _(() => {
    !p && f > 0 && N.current?.focus();
  }, [p, f]);
  const E = () => {
    g(0), x(!0), y(void 0), b(!0), A(l("voice.started"));
  }, H = () => {
    b(!1), (e === void 0 || e === "") && x(!1), A(l("voice.ended"));
  }, L = `${Math.floor(f / 60)}:${String(f % 60).padStart(2, "0")}`, I = f >= xs;
  return /* @__PURE__ */ u("div", { ref: c, id: o, style: m, className: w, ...h, children: [
    p ? /* @__PURE__ */ u("div", { className: "mds-voice-bar", role: "status", "aria-label": l("voice.recording"), children: [
      /* @__PURE__ */ t("span", { className: "mds-voice-wave", "aria-hidden": "true", children: vs.map((P, T) => /* @__PURE__ */ t("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": P }, T)) }),
      /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", children: l("voice.recordingWord") }),
      /* @__PURE__ */ u("span", { className: I ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        L,
        I ? ` ${l("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ t(Q, { label: l("voice.stop"), onPress: H, children: /* @__PURE__ */ t(Ia, { size: 24 }) })
    ] }) : /* @__PURE__ */ u("div", { className: "mds-voice-row", children: [
      i ? /* @__PURE__ */ t(Q, { label: l("voice.start"), onPress: E, disabled: r || n === "loading", children: /* @__PURE__ */ t(Za, { size: 24 }) }) : null,
      e !== void 0 || !k || f > 0 ? /* @__PURE__ */ u("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ t(
          et,
          {
            label: l("voice.review"),
            value: e ?? "",
            onChange: a,
            disabled: r,
            ref: N
          }
        ),
        /* @__PURE__ */ t(be, { variant: "primary", onPress: () => {
        }, disabled: e === void 0 || e === "", children: l("voice.send") })
      ] }) : null
    ] }),
    k ? null : /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: l("voice.heardNothing") }),
    v ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: v }) : null,
    s ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: l("voice.permission") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: j })
  ] });
}
const kd = [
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
function Ye({
  label: e,
  caption: n,
  value: a,
  onChange: r,
  placeholder: s,
  state: i = "idle",
  disabled: d = !1,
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
    d ? "mds-text-field--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), g = c ? `${c}-input` : void 0;
  return /* @__PURE__ */ u("span", { ref: p, id: c, style: h, className: f, ...b, children: [
    /* @__PURE__ */ u("label", { className: "mds-text-field-label mds-type-label", htmlFor: g, children: [
      e,
      o ? /* @__PURE__ */ t("span", { className: "mds-text-field-optional mds-type-caption", children: l("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "input",
      {
        id: g,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: d,
        placeholder: s,
        "aria-label": c ? void 0 : e,
        "aria-invalid": i === "error" || void 0,
        onChange: (k) => r?.(k.target.value)
      }
    ),
    n ? /* @__PURE__ */ u("span", { className: i === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      i === "error" ? /* @__PURE__ */ t(Xe, { size: 14 }) : null,
      n
    ] }) : null
  ] });
}
const xd = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function vd({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: s,
  className: i,
  id: d,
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
      id: d,
      style: o,
      className: ["mds-filter-chips", i].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      ...c,
      children: e.map((p) => /* @__PURE__ */ t(
        ys,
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
function ys({
  chip: e,
  selected: n,
  disabled: a,
  onToggle: r
}) {
  const { isPressed: s, pressProps: i } = M({ onPress: () => r(e.value), disabled: a }), d = [
    "mds-filter-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: d,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...i,
      children: [
        n ? /* @__PURE__ */ t(ge, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
      ]
    }
  );
}
const yd = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips"
];
function _e({
  children: e,
  label: n,
  trailing: a,
  density: r = "regular",
  className: s,
  id: i,
  style: d,
  ref: o,
  ...m
}) {
  const c = [
    "mds-surface",
    r === "list" ? "mds-surface--list" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: o, id: i, style: d, className: c, ...m, children: [
    n || a ? /* @__PURE__ */ u("div", { className: "mds-surface-header", children: [
      n ? /* @__PURE__ */ t("h3", { className: "mds-surface-title", children: n }) : null,
      a ? /* @__PURE__ */ t("div", { className: "mds-surface-action", children: a }) : null
    ] }) : null,
    e
  ] });
}
const Nd = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list"
];
function Ue({ children: e, className: n, id: a, style: r, ref: s, ...i }) {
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
const wd = [
  "default",
  "inSurface"
];
function Ad({
  label: e,
  caption: n,
  onPress: a,
  children: r,
  className: s,
  id: i,
  style: d,
  ref: o,
  ...m
}) {
  const c = r == null, { isPressed: h, pressProps: p } = M({ onPress: () => a?.(), disabled: c }), b = !c && a !== void 0, f = ["mds-section", s].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("section", { ref: o, id: i, style: d, className: f, ...m, children: [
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
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-label", children: l("button.all") }),
            /* @__PURE__ */ t(Ke, { size: 16, className: "mds-section-see-all-icon" })
          ]
        }
      ) : null
    ] }),
    r
  ] });
}
const Sd = [
  "default",
  "withCount",
  "withSeeAll",
  "empty"
], Te = 80, Et = ce.size["dot-signal"] / 2, Ns = ce.border["signal-line"], ke = Et + Ns / 2;
function ws(e, n) {
  const a = e.length, r = Math.min(...e), i = Math.max(...e) - r, d = (c) => a === 1 ? Te - ke : ke + c / (a - 1) * (Te - 2 * ke), o = (c) => i === 0 ? n / 2 : ke + (1 - (c - r) / i) * (n - 2 * ke);
  return { points: e.map((c, h) => `${d(h).toFixed(2)},${o(c).toFixed(2)}`).join(" "), endX: d(a - 1), endY: o(e[a - 1]) };
}
function Rt({
  values: e,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: s,
  fullWidth: i = !1
}) {
  const d = s ?? ce.size["sparkline-height"], o = !r && e.length >= 1 ? ws(e, d) : null;
  return /* @__PURE__ */ u(
    "svg",
    {
      viewBox: `0 0 ${Te} ${d}`,
      width: i ? "100%" : Te,
      height: d,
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
              strokeWidth: ce.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ t("circle", { className: a, cx: o.endX, cy: o.endY, r: Et }) : null
      ]
    }
  );
}
function Pd({
  leading: e,
  label: n,
  state: a = !1,
  caption: r,
  value: s,
  trailing: i,
  draft: d,
  tone: o = "start",
  onPress: m,
  disabled: c = !1,
  className: h,
  id: p,
  style: b,
  ref: f,
  ...g
}) {
  const { isPressed: k, pressProps: x } = M({ onPress: () => m?.(), disabled: c }), { hidden: v } = ie(), y = d !== void 0, N = s != null && typeof s != "string", w = s === void 0 ? D().missingGlyph : N ? s : v && y ? D().hiddenGlyph : s, j = [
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
      className: j,
      disabled: c,
      "data-ds-exempt": c ? void 0 : "",
      ...x,
      ...g,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-tile-header", children: [
          e ? /* @__PURE__ */ t("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: e }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ t("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ u("span", { className: "mds-tile-content", children: [
          d ? /* @__PURE__ */ t("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
            Rt,
            {
              values: d,
              hidden: v,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tile-value", children: N ? w : /* @__PURE__ */ t("bdi", { dir: "ltr", children: w }) }),
          i ? /* @__PURE__ */ t("span", { className: "mds-tile-line mds-type-caption", children: i }) : null
        ] })
      ]
    }
  );
}
const Bd = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function As(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function Ss({ value: e }) {
  const { hidden: n } = ie(), r = e === void 0 ? D().missingGlyph : n ? D().hiddenGlyph : null, { whole: s, cents: i } = As(e ?? D().missingGlyph), o = (e ?? "").length > 9 ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero";
  return /* @__PURE__ */ t("span", { className: `mds-hero-value ${o}`, children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ t("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ u(q, { children: [
    /* @__PURE__ */ t("span", { className: "mds-hero-value-whole", children: s }),
    i ? /* @__PURE__ */ t("span", { className: "mds-hero-value-cents", children: i }) : null
  ] }) }) });
}
function Ps({ values: e }) {
  const { hidden: n } = ie();
  return /* @__PURE__ */ t("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
    Rt,
    {
      values: e,
      hidden: n,
      height: ce.size["hero-sparkline-height"],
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
  onDismiss: d,
  onChange: o,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const { isPressed: f, pressProps: g } = M({ onPress: () => d?.() }), { hidden: k } = ie(), x = k && n !== void 0, v = ["mds-hero-surface", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("section", { ref: p, id: c, style: h, className: v, ...b, children: [
    /* @__PURE__ */ u("header", { className: "mds-hero-header", children: [
      /* @__PURE__ */ t("span", { className: "mds-hero-label", children: e }),
      /* @__PURE__ */ t(sr, { className: "mds-hero-toggle", onChange: o })
    ] }),
    /* @__PURE__ */ u("p", { className: "mds-hero-amount", children: [
      /* @__PURE__ */ u("span", { className: "mds-hero-visual", "aria-hidden": x || void 0, children: [
        /* @__PURE__ */ t(Ss, { value: n }),
        a && n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-hero-unit", children: a }) : null
      ] }, x ? "hidden" : "shown"),
      x ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: D().hidden }) : null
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
    i ? /* @__PURE__ */ t(Ps, { values: i }) : null
  ] });
}
const jd = [
  "default",
  "withCents",
  "missing",
  "longNumber",
  "noDiff",
  "withSparkline"
];
function Hd({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: s,
  state: i,
  href: d,
  children: o,
  onPress: m,
  disabled: c = !1,
  className: h,
  id: p,
  style: b,
  ref: f,
  ...g
}) {
  const { isPressed: k, pressProps: x } = M({ onPress: () => m?.(), disabled: c }), v = m !== void 0 || d !== void 0, y = o != null, N = d ? "a" : v ? "button" : "div", w = [
    "mds-object-card",
    k ? "mds-object-card--pressed" : "",
    c ? "mds-object-card--disabled" : "",
    y ? "mds-object-card--with-action" : "",
    v ? "" : "mds-object-card--passive",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: f, id: p, style: b, className: ["mds-object-card-wrap", c ? "mds-object-card-wrap--disabled" : "", h].filter(Boolean).join(" "), ...g, children: [
    /* @__PURE__ */ u(
      N,
      {
        className: w,
        href: d,
        type: N === "button" ? "button" : void 0,
        disabled: N === "button" ? c : void 0,
        ...v ? x : {},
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
const Cd = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function Bs(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function Ms({
  label: e,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: s,
  debt: i,
  onDismiss: d,
  loading: o = !1,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const { isPressed: f, pressProps: g } = M({ onPress: () => d?.() }), { hidden: k } = ie(), x = k && a !== void 0 && a !== null && !o, { whole: v, cents: y } = Bs(x ? "—" : a ?? "—"), N = ["mds-metric", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: p, id: c, style: h, className: N, ...b, children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-label mds-type-label", children: e }),
    /* @__PURE__ */ t("p", { className: "mds-metric-amount", children: o ? /* @__PURE__ */ t("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : x ? /* @__PURE__ */ u(q, { children: [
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
            /* @__PURE__ */ t("bdi", { dir: "ltr", children: /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: D().hiddenGlyph }) }),
            r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: D().hidden })
    ] }) : /* @__PURE__ */ u(q, { children: [
      /* @__PURE__ */ t(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          children: /* @__PURE__ */ u("bdi", { dir: "ltr", children: [
            /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: v }),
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
const Td = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function Zd({ size: e, ...n }) {
  return /* @__PURE__ */ t(Ms, { ...n, size: "sm", className: ["mds-metric-small", n.className].filter(Boolean).join(" ") });
}
const $d = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function Id({
  selected: e = !1,
  onPress: n,
  onLongPress: a,
  className: r,
  id: s,
  style: i,
  ref: d,
  ...o
}) {
  const { isPressed: m, pressProps: c } = M({ onPress: n, onLongPress: a }), h = l(e ? "sr.askUnread" : "sr.ask"), p = ["mds-ask-button", m ? "mds-ask-button--pressed" : "", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: d,
      id: s,
      style: i,
      type: "button",
      className: p,
      "aria-label": h,
      ...o,
      ...c,
      children: [
        /* @__PURE__ */ t(hn, { size: 28 }),
        e ? /* @__PURE__ */ t("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const Vd = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "longPressRecording"
];
function Ld({
  value: e = 0,
  label: n,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: d,
  ...o
}) {
  const { isPressed: m, pressProps: c } = M({ onPress: a }), h = yt(e, vt.unread), p = n ?? (e > 0 ? l("sr.notificationsCount", { counted: h }) : l("sr.notifications")), b = [
    "mds-notifications-button",
    m ? "mds-notifications-button--pressed" : "",
    e > 0 ? "mds-notifications-button--unread" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: d,
      id: s,
      style: i,
      type: "button",
      className: b,
      "aria-label": p,
      ...o,
      ...c,
      children: [
        /* @__PURE__ */ t(yn, {}),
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
function Dd({
  label: e,
  caption: n,
  locked: a = !1,
  onPress: r,
  className: s,
  id: i,
  style: d,
  ref: o,
  ...m
}) {
  const { isPressed: c, pressProps: h } = M({ onPress: r }), p = [
    "mds-project-switcher",
    c ? "mds-project-switcher--pressed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: o,
      id: i,
      style: d,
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
const Ed = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret"
];
function Rd({
  leading: e,
  trailing: n,
  caption: a = !1,
  label: r,
  className: s,
  id: i,
  style: d,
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
      style: d,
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
const Od = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled"
];
function zd({
  label: e,
  selected: n = !1,
  leading: a,
  onPress: r,
  className: s,
  ref: i,
  ...d
}) {
  const { isPressed: o, pressProps: m } = M({ onPress: r }), c = [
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
      ...d,
      ...m,
      children: [
        a ? /* @__PURE__ */ t("span", { className: "mds-tab-icon", "aria-hidden": "true", children: a }) : null,
        /* @__PURE__ */ t("span", { className: "mds-tab-label", children: e })
      ]
    }
  );
}
function qd({
  children: e,
  value: n,
  onChange: a,
  className: r,
  id: s,
  style: i,
  ref: d,
  ...o
}) {
  const m = Yt.toArray(e), c = m.some(
    (p) => p && typeof p == "object" && "props" in p && p.props.selected !== void 0
  ), h = n ?? 0;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: d,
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
const Yd = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function _d({
  label: e,
  leading: n,
  caption: a = !1,
  trailing: r,
  className: s,
  id: i,
  style: d,
  ref: o,
  ...m
}) {
  const c = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("header", { ref: o, id: i, style: d, className: c, ...m, children: [
    n,
    /* @__PURE__ */ t("h1", { className: "mds-page-header-title", children: e }),
    r ? /* @__PURE__ */ t("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const Ud = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], js = {
  draft: l("saveState.draft"),
  sending: l("saveState.sending"),
  saved: l("saveState.saved"),
  failed: l("saveState.failed")
};
function Wd({
  saveState: e,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  const d = At(e === "sending"), o = [
    "mds-save-state",
    `mds-save-state--${e}`,
    e === "sending" && !d ? "mds-save-state--pending-delay" : "",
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
        e === "draft" ? /* @__PURE__ */ t(_n, { size: 14 }) : e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ t(Bt, { size: 14 }) }) : e === "failed" ? /* @__PURE__ */ t(Xe, { size: 14 }) : null,
        /* @__PURE__ */ t("span", { className: "mds-save-state-text", children: js[e] }),
        e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: l("sr.saveSaved") }) : null,
        e === "failed" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: l("sr.saveFailed") }) : null
      ]
    }
  );
}
const Gd = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function Qd({
  label: e,
  trailing: n,
  onDismiss: a,
  className: r,
  id: s,
  style: i,
  ref: d,
  ...o
}) {
  const m = V(null), c = V(0), h = V(0), p = n ? 5e3 : 3e3;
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
      ref: d,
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
const Kd = ["default", "withAction", "focusedPaused"], Hs = {
  offline: Qn,
  locked: Xn,
  info: ea
};
function Xd({
  tone: e,
  label: n,
  trailing: a,
  className: r,
  id: s,
  style: i,
  ref: d,
  ...o
}) {
  const m = Hs[e];
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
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
const Jd = ["offline", "locked", "info", "withAction"];
function eo({
  label: e,
  caption: n,
  value: a,
  direction: r,
  draft: s = !1,
  time: i,
  onPress: d,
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
  const { isPressed: x, pressProps: v } = M({ onPress: d, onLongPress: o, disabled: c });
  if (m === "loading")
    return /* @__PURE__ */ u("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: b, style: f, ref: g, children: [
      /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t(B, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-movement-row-text", children: [
        /* @__PURE__ */ t(B, { variant: "body" }),
        /* @__PURE__ */ t(B, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-movement-row-end", children: /* @__PURE__ */ t(B, { variant: "caption" }) })
    ] });
  const y = [
    "mds-movement-row",
    "mds-object-row",
    x ? "mds-object-row--pressed" : "",
    c ? "mds-object-row--disabled" : "",
    "mds-movement-row--" + r,
    p
  ].filter(Boolean).join(" "), N = [
    l(r === "out" ? "sr.movementRowOut" : "sr.movementRowIn"),
    e,
    n,
    a == null ? l("money.ariaMissing") : "",
    s ? l("state.draft") : i ?? ""
  ].filter(Boolean).join(l("sr.listSeparator"));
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
      ...v,
      ...k,
      children: [
        /* @__PURE__ */ t(O, { children: r === "in" ? /* @__PURE__ */ t(Fa, { size: 24 }) : /* @__PURE__ */ t(Ea, { size: 24 }) }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: e }),
          n ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
        ] }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(K, { value: a, flow: r }) }),
          /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: s ? /* @__PURE__ */ t(re, { tone: "waiting", label: l("state.draft") }) : h ?? i })
        ] })
      ]
    }
  );
}
const to = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function no({
  from: e,
  to: n,
  caption: a,
  value: r,
  time: s,
  onPress: i,
  onLongPress: d,
  state: o = "idle",
  disabled: m = !1,
  className: c,
  id: h,
  style: p,
  ref: b,
  ...f
}) {
  const { isPressed: g, pressProps: k } = M({ onPress: i, onLongPress: d, disabled: m });
  if (o === "loading")
    return /* @__PURE__ */ u("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: h, style: p, ref: b, children: [
      /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t(B, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-transfer-row-text", children: [
        /* @__PURE__ */ t(B, { variant: "body" }),
        /* @__PURE__ */ t(B, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-transfer-row-end", children: /* @__PURE__ */ t(B, { variant: "caption" }) })
    ] });
  const x = [
    "mds-transfer-row",
    "mds-object-row",
    g ? "mds-object-row--pressed" : "",
    m ? "mds-object-row--disabled" : "",
    c
  ].filter(Boolean).join(" "), v = [
    l("sr.transferFrom", { from: e, to: n }),
    a,
    r == null ? l("money.ariaMissing") : "",
    s ?? ""
  ].filter(Boolean).join(l("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "button",
    {
      ref: b,
      type: "button",
      id: h,
      style: p,
      className: x,
      disabled: m,
      "aria-label": v,
      "data-ds-check": "transfer-row",
      ...k,
      ...f,
      children: [
        /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t(pa, { size: 24 }) }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ u("span", { className: "mds-transfer-row-route", children: [
            e,
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: l("transfer.arrow") }),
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
const ao = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], Cs = {
  cash: oa,
  bank: ca,
  wallet: ua
};
function ro({
  label: e,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: s = !1,
  onPress: i,
  state: d = "idle",
  className: o,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const { hidden: b } = ie(), f = d === "loading", g = Cs[n], { isPressed: k, pressProps: x } = M({ onPress: i, disabled: f }), v = [
    e,
    l("fund.balanceWord"),
    s ? l("sr.fundHasDraft") : ""
  ].filter(Boolean).join(l("sr.listSeparator")), y = [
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
      "aria-label": v,
      disabled: f,
      "data-ds-check": "fund-card",
      ...x,
      ...p,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ t(O, { size: "sm", children: /* @__PURE__ */ t(g, { size: 16 }) }),
          /* @__PURE__ */ t("span", { className: "mds-fund-card-name mds-type-body-strong", children: e }),
          s ? /* @__PURE__ */ t("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-fund-card-balance", children: f ? /* @__PURE__ */ u(q, { children: [
          /* @__PURE__ */ t(B, { variant: "hero" }),
          /* @__PURE__ */ t(B, { variant: "caption" })
        ] }) : b ? /* @__PURE__ */ t(K, { value: a, size: "lg" }) : /* @__PURE__ */ u(q, { children: [
          /* @__PURE__ */ t(K, { value: a, size: "lg" }),
          r ? /* @__PURE__ */ t("span", { className: "mds-fund-card-last mds-type-caption", children: r }) : null
        ] }) })
      ]
    }
  );
}
const so = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function pt(e) {
  if (e == null) return null;
  const n = String(e).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function Ts({
  value: e,
  total: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: d,
  ...o
}) {
  const { hidden: m } = ie(), c = m && a !== "loading", h = a === "loading", p = pt(e), b = pt(n), f = b !== null && b > 0 && p !== null && p >= 0, g = f ? Math.min(p, b) : 0, k = f ? b : 1, x = Math.round(g / k * 1e3) / 10, v = Math.max(k - g, 0), y = [
    "mds-payment-progress",
    c ? "mds-payment-progress--hidden" : "",
    h ? "mds-payment-progress--loading" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "div",
    {
      ref: d,
      id: s,
      style: i,
      className: y,
      role: c || h ? void 0 : "progressbar",
      "aria-label": l("sr.debtProgress", {
        paid: G(e, { texts: D() }).aria,
        total: G(n, { texts: D() }).aria
      }),
      "aria-valuenow": c || h ? void 0 : x,
      "aria-valuemin": c || h ? void 0 : 0,
      "aria-valuemax": c || h ? void 0 : 100,
      "aria-busy": h || void 0,
      ...o,
      children: c ? /* @__PURE__ */ t("span", { className: "mds-payment-progress-hidden mds-type-caption", children: D().hidden }) : /* @__PURE__ */ u(q, { children: [
        /* @__PURE__ */ t("span", { className: "mds-payment-progress-track", children: /* @__PURE__ */ t(
          "span",
          {
            className: "mds-payment-progress-fill",
            style: { "--mds-payment-progress-share": `${x}%` }
          }
        ) }),
        /* @__PURE__ */ u("span", { className: "mds-payment-progress-line", children: [
          l("payment.paid"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(K, { value: g / 1e3 }) }),
          " · ",
          l("payment.remaining"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(K, { value: v / 1e3 }) })
        ] })
      ] })
    }
  );
}
const io = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function oo({
  label: e,
  value: n,
  debt: a,
  caption: r,
  paid: s,
  total: i,
  tone: d,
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
  const { hidden: x } = ie(), v = h === "loading", { isPressed: y, pressProps: N } = M({ onPress: c, disabled: v }), w = a === "owed-to-you" ? "forYou" : "againstYou";
  if (v)
    return /* @__PURE__ */ t("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: b, style: f, ref: g, children: /* @__PURE__ */ u("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t(B, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ t(B, { variant: "body" }),
        /* @__PURE__ */ t(B, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ t(B, { variant: "caption" }) })
    ] }) });
  const j = [
    e,
    G(n, { debt: w, texts: D() }).aria,
    r,
    s !== void 0 && i !== void 0 ? l("sr.debtProgress", {
      paid: G(s, { texts: D() }).aria,
      total: G(i, { texts: D() }).aria
    }) : "",
    d === "overdue" ? l("debt.overdue") : "",
    d === "done" ? l("debt.settled") : ""
  ].filter(Boolean).join(l("sr.listSeparator")), A = [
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
      className: A,
      "aria-label": j,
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
            /* @__PURE__ */ t("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ t(K, { value: n, debt: w }) }),
            d === "overdue" ? /* @__PURE__ */ t(re, { tone: "waiting", label: l("debt.overdue") }) : null,
            d === "done" ? /* @__PURE__ */ t(re, { tone: "done", label: l("debt.settled") }) : null
          ] })
        ] }),
        !x && s !== void 0 && i !== void 0 && d !== "done" ? /* @__PURE__ */ t("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ t(Ts, { value: s, total: i }) }) : null,
        d !== "done" && m ? /* @__PURE__ */ t("span", { className: "mds-debt-card-action", children: m }) : null
      ]
    }
  );
}
const lo = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function ft({
  label: e,
  counted: n,
  value: a,
  loading: r
}) {
  return /* @__PURE__ */ u("span", { className: "mds-debt-summary-col", children: [
    /* @__PURE__ */ t("span", { className: "mds-debt-summary-label mds-type-label", children: e }),
    r ? /* @__PURE__ */ t(B, { variant: "hero" }) : /* @__PURE__ */ t(K, { value: a, size: "lg" }),
    r ? /* @__PURE__ */ t(B, { variant: "caption" }) : /* @__PURE__ */ t("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function co({
  forYou: e,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: d,
  ...o
}) {
  const m = a === "loading", c = [
    l("debt.forYou"),
    G(e.value, { texts: D() }).aria,
    e.counted
  ].join(" "), h = [
    l("debt.againstYou"),
    G(n.value, { texts: D() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      id: s,
      style: i,
      className: ["mds-debt-summary", m ? "mds-debt-summary--loading" : "", r].filter(Boolean).join(" "),
      role: "group",
      "aria-label": `${c}. ${h}.`,
      "data-ds-check": "debt-summary",
      ...o,
      children: [
        /* @__PURE__ */ t(ft, { label: l("debt.forYou"), counted: e.counted, value: e.value, loading: m }),
        /* @__PURE__ */ t(ft, { label: l("debt.againstYou"), counted: n.counted, value: n.value, loading: m })
      ]
    }
  );
}
const mo = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function Zs(e) {
  return l(`badge.${e}`);
}
function uo({
  label: e,
  caption: n,
  value: a,
  time: r,
  tone: s,
  badge: i,
  cancelled: d = !1,
  action: o,
  onPress: m,
  state: c = "idle",
  className: h,
  id: p,
  style: b,
  ref: f,
  ...g
}) {
  const k = c === "loading", { isPressed: x, pressProps: v } = M({ onPress: m, disabled: k });
  if (k)
    return /* @__PURE__ */ t("div", { className: "mds-order-card mds-order-card--loading", "aria-busy": "true", id: p, style: b, ref: f, children: /* @__PURE__ */ u("span", { className: "mds-order-card-head", children: [
      /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t(B, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ t(B, { variant: "body" }),
        /* @__PURE__ */ t(B, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-order-card-head", children: /* @__PURE__ */ t(B, { variant: "caption" }) })
    ] }) });
  const y = [
    e,
    n,
    a != null ? G(a, { texts: D() }).aria : "",
    r,
    i ? i.props.label ?? "" : s ? Zs(s) : "",
    d ? l("badge.cancelled") : ""
  ].filter(Boolean).join(l("sr.listSeparator")), N = [
    "mds-card-shell",
    "mds-order-card",
    x ? "mds-card-shell--pressed" : "",
    d ? "mds-order-card--cancelled" : "",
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
      ...v,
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
          /* @__PURE__ */ t("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Je, { size: 16 }) }),
          /* @__PURE__ */ t("span", { children: r }),
          i ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: i }) : s ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ t(re, { tone: s }) }) : null
        ] }) : null,
        !d && o ? /* @__PURE__ */ t("span", { className: "mds-order-card-action", children: o }) : null
      ]
    }
  );
}
const ho = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function $s(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function Is(e, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], s = n < 3 ? e - 1 : e;
  return (s + Math.floor(s / 4) - Math.floor(s / 100) + Math.floor(s / 400) + r[n - 1] + a) % 7;
}
function po({
  items: e,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: s,
  state: i = "idle",
  className: d,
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
      className: ["mds-week-strip", d].filter(Boolean).join(" "),
      "data-ds-check": "week-strip",
      ...h,
      children: e.map((b) => {
        const f = $s(b.date);
        if (!f) return null;
        const g = Is(f.y, f.m, f.d), k = n === b.date, x = a === b.date, v = b.items ?? 0, y = l(`day.${g}`) ?? String(g), N = l(`month.${f.m}`) ?? String(f.m), w = [
          `${y} ${f.d} ${N}`,
          x ? l("sr.weekStripToday") : "",
          v > 0 ? l("sr.weekStripItems", { counted: v }) : ""
        ].filter(Boolean).join(l("sr.listSeparator"));
        return /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            role: "radio",
            "aria-checked": k,
            "aria-label": w,
            className: [
              "mds-week-strip-day",
              k ? "mds-week-strip-day--selected" : "",
              x ? "mds-week-strip-day--today" : ""
            ].filter(Boolean).join(" "),
            onClick: () => s?.(b.date),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-week-strip-name mds-type-micro", children: y }),
              /* @__PURE__ */ t("span", { className: "mds-week-strip-mark", children: f.d }),
              !p && v > 0 ? /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true", children: v <= 3 ? Array.from({ length: v }, (j, A) => /* @__PURE__ */ t("span", { className: "mds-week-strip-dot" }, A)) : /* @__PURE__ */ t("span", { className: "mds-week-strip-count mds-type-micro", children: v }) }) : /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true" })
            ]
          },
          b.date
        );
      })
    }
  );
}
const fo = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function Vs(e) {
  const n = `badge.${e}`;
  return l(n);
}
const fe = 64;
function Ls(e) {
  return Jt({ h: e, m: 0 });
}
function bo({
  items: e,
  min: n = 8,
  max: a = 20,
  now: r,
  state: s = "idle",
  className: i,
  id: d,
  style: o,
  ref: m,
  ...c
}) {
  const h = s === "loading", p = Array.from({ length: Math.max(0, a - n) }, (k, x) => n + x), b = (k) => (k / 60 - n) * fe;
  if (!h && e.length === 0)
    return /* @__PURE__ */ t(Ie, { label: l("agenda.emptyDay") });
  const f = [...e].sort((k, x) => k.hour * 60 + (k.startMinutes ?? 0) - (x.hour * 60 + (x.startMinutes ?? 0))), g = [];
  return f.forEach((k, x) => {
    const v = k.hour * 60 + (k.startMinutes ?? 0), y = k.minutes ? v + k.minutes : v, N = g.find((w) => v < w.end && y > w.start);
    N ? (N.items.push(x), N.end = Math.max(N.end, y)) : g.push({ start: v, end: y, items: [x] });
  }), /* @__PURE__ */ u(
    "div",
    {
      ref: m,
      id: d,
      style: o,
      className: ["mds-day-timeline", h ? "mds-day-timeline--loading" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...c,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: p.map((k) => /* @__PURE__ */ t("div", { className: "mds-day-timeline-hour", children: Ls(k) }, k)) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": l("sr.timelineItems"),
            style: { height: p.length * fe },
            children: h ? /* @__PURE__ */ t("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: fe, insetInline: 0, height: fe * 1.5 }, children: /* @__PURE__ */ t(B, { variant: "body" }) }) : /* @__PURE__ */ u(q, { children: [
              g.map((k) => {
                const x = 100 / k.items.length;
                return /* @__PURE__ */ t(
                  "div",
                  {
                    className: "mds-day-timeline-lane",
                    style: {
                      insetInlineStart: 0,
                      width: "100%",
                      top: b(k.start),
                      height: Math.max(k.end - k.start, 0) * (fe / 60)
                    },
                    children: k.items.map((v, y) => {
                      const N = f[v], w = N.hour * 60 + (N.startMinutes ?? 0), j = N.minutes ? w + N.minutes : w, A = [
                        N.time,
                        N.label,
                        N.tone && N.tone !== "neutral" ? Vs(N.tone) : ""
                      ].filter(Boolean).join(l("sr.listSeparator"));
                      return N.minutes ? /* @__PURE__ */ u(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": A,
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
                            top: b(w) - b(k.start),
                            insetInlineStart: `${y * x}%`,
                            width: `calc(${x}% - ${y === 0 ? 0 : 4}px)`,
                            height: Math.max((j - w) * (fe / 60), 32)
                          },
                          onClick: () => N.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-title", children: N.label }),
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-time", children: N.time })
                          ]
                        },
                        v
                      ) : /* @__PURE__ */ u(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": A,
                          className: "mds-day-timeline-moment",
                          style: {
                            top: b(w) - b(k.start),
                            insetInlineStart: `${y * x}%`,
                            maxWidth: `${x}%`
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
                        v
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
const go = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function ko({
  items: e,
  state: n = "idle",
  className: a,
  id: r,
  style: s,
  ref: i,
  ...d
}) {
  const o = n === "loading", m = e.filter((c) => c.rows.length > 0);
  return o ? /* @__PURE__ */ t("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: r, style: s, ref: i, ...d, children: [0, 1].map((c) => /* @__PURE__ */ u("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(B, { variant: "caption" }) }),
    /* @__PURE__ */ u(_e, { children: [
      /* @__PURE__ */ t(xe, { label: "…", leading: /* @__PURE__ */ t(B, { variant: "mark" }), value: /* @__PURE__ */ t(B, { variant: "caption" }) }),
      /* @__PURE__ */ t(xe, { label: "…", leading: /* @__PURE__ */ t(B, { variant: "mark" }), value: /* @__PURE__ */ t(B, { variant: "caption" }) })
    ] })
  ] }, c)) }) : m.length === 0 ? /* @__PURE__ */ t(Ie, { label: l("agenda.emptyAll") }) : /* @__PURE__ */ t(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-agenda-list", a].filter(Boolean).join(" "),
      "data-ds-check": "agenda-list",
      ...d,
      children: m.map((c) => /* @__PURE__ */ u("div", { className: "mds-agenda-list-group", children: [
        /* @__PURE__ */ u("h4", { className: "mds-agenda-list-heading", children: [
          /* @__PURE__ */ t("span", { children: c.label }),
          /* @__PURE__ */ u("span", { className: "mds-agenda-list-count", children: [
            l("sr.listSeparator"),
            c.rows.length
          ] })
        ] }),
        /* @__PURE__ */ t(_e, { children: c.rows.map((h) => /* @__PURE__ */ t(
          xe,
          {
            label: h.label,
            caption: h.caption,
            value: /* @__PURE__ */ t("bdi", { dir: "ltr", children: h.time }),
            trailing: h.badge ?? (h.tone ? /* @__PURE__ */ t(re, { tone: h.tone }) : void 0),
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
function vo({
  items: e,
  value: n,
  step: a,
  onChange: r,
  state: s = "idle",
  className: i,
  id: d,
  style: o,
  ref: m,
  ...c
}) {
  const h = s === "loading", p = e.some((b) => b.slots.length > 0);
  return !h && !p ? /* @__PURE__ */ t(Ie, { label: l("slot.empty") }) : /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: d,
      style: o,
      className: ["mds-slot-picker", i].filter(Boolean).join(" "),
      "data-ds-check": "slot-picker",
      ...c,
      children: e.map((b) => /* @__PURE__ */ u("div", { className: "mds-slot-picker-group", children: [
        /* @__PURE__ */ t("p", { className: "mds-slot-picker-group-label", children: b.label }),
        h ? /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", "aria-hidden": "true", children: Array.from({ length: 3 }, (f, g) => /* @__PURE__ */ t(B, { variant: "caption" }, g)) }) : /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", role: "radiogroup", "aria-label": b.label, children: b.slots.map((f) => {
          const g = b.disabled?.includes(f) ?? !1, k = n === f;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": k,
              "aria-label": g ? `${f} ${l("sr.slotUnavailable")}` : f,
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
const yo = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
];
function Fs({
  items: e,
  value: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...d
}) {
  const o = Math.max(0, Math.min(n, e.length - 1)), m = e[o]?.label ?? "", c = [
    l("sr.statusTrackStages"),
    l("sr.statusTrackStep", { n: o + 1, m: e.length }),
    m
  ].join(l("sr.listSeparator"));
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
      ...d,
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
const No = ["early", "mid", "last", "problem"];
function Ds(e) {
  const n = `badge.${e}`;
  return l(n);
}
function wo({
  label: e,
  caption: n,
  time: a,
  tone: r,
  badge: s,
  driver: i,
  action: d,
  onPress: o,
  state: m = "idle",
  className: c,
  id: h,
  style: p,
  ref: b,
  ...f
}) {
  const g = m === "loading", { isPressed: k, pressProps: x } = M({ onPress: o, disabled: g });
  if (g)
    return /* @__PURE__ */ t("div", { className: "mds-card-shell mds-delivery-request-card mds-delivery-request-card--loading", "aria-busy": "true", id: h, style: p, ref: b, children: /* @__PURE__ */ u("span", { className: "mds-delivery-request-card-head", children: [
      /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t(B, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(B, { variant: "body" }),
        /* @__PURE__ */ t(B, { variant: "caption" })
      ] })
    ] }) });
  const v = [
    `${l("delivery.to")} ${e}`,
    n,
    a,
    s ? s.props.label ?? "" : "",
    r && r !== "neutral" ? Ds(r) : ""
  ].filter(Boolean).join(l("sr.listSeparator"));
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
      "aria-label": v,
      "data-ds-check": "delivery-request-card",
      ...x,
      ...f,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-delivery-request-card-head", children: [
          i ? /* @__PURE__ */ t(O, { value: i }) : /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t("span", { className: "mds-delivery-request-card-nav", "aria-hidden": "true", children: /* @__PURE__ */ t(kn, { size: 24 }) }) }),
          /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-type-body-strong", children: `${l("delivery.to")} ${e}` }),
            n ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: n }) : null
          ] }),
          s || (r ? /* @__PURE__ */ t(re, { tone: r }) : null)
        ] }),
        a ? /* @__PURE__ */ u("span", { className: "mds-delivery-request-card-time", children: [
          /* @__PURE__ */ t("span", { className: "mds-delivery-request-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Je, { size: 16 }) }),
          /* @__PURE__ */ t("span", { children: a })
        ] }) : null,
        d ? /* @__PURE__ */ t("span", { className: "mds-delivery-request-card-action", children: d }) : null
      ]
    }
  );
}
const Ao = [
  "needsDecision",
  "assigned",
  "plain",
  "loading"
];
function So({
  label: e,
  caption: n,
  value: a,
  inList: r = !0,
  result: s,
  accept: i,
  reject: d,
  state: o = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = o === "rejected", g = o === "accepting", k = o === "loading", x = [
    l("quote.offerFrom", { label: e }),
    l("quote.approved"),
    G(a, { texts: D() }).aria,
    l("quote.resultSentence"),
    f ? l("quote.rejected") : ""
  ].filter(Boolean).join(l("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "div",
    {
      ref: p,
      id: c,
      style: h,
      role: "group",
      "aria-label": x,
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
            f ? /* @__PURE__ */ t(re, { tone: "neutral", label: l("quote.rejected") }) : null
          ] })
        ] }),
        /* @__PURE__ */ u("span", { className: "mds-quote-card-price", children: [
          /* @__PURE__ */ t(K, { value: a, size: "lg" }),
          /* @__PURE__ */ t("span", { className: "mds-quote-card-result mds-type-caption", children: s ?? l("quote.resultSentence") })
        ] }),
        r && !f ? /* @__PURE__ */ u("span", { className: "mds-quote-card-actions", children: [
          /* @__PURE__ */ t("span", { "aria-hidden": g || void 0, className: g ? "mds-quote-card--await" : "", children: i }),
          d
        ] }) : null
      ]
    }
  );
}
const Po = ["inList", "inSheet", "accepting", "rejected"];
function Es({ className: e, ...n }) {
  return /* @__PURE__ */ t(
    Fs,
    {
      className: ["mds-job-track", e].filter(Boolean).join(" "),
      "data-ds-check": "job-track",
      ...n
    }
  );
}
const Bo = ["running", "problem"];
function Mo({
  label: e,
  items: n,
  audience: a = "owner",
  accept: r,
  reject: s,
  result: i,
  decided: d,
  state: o = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = o === "loading", g = e ?? l("issue.title"), k = [
    g,
    ...n.map((x) => `${x.key}: ${x.value}`),
    a === "driver" ? l("issue.awaitingOwner") : ""
  ].join(l("sr.listSeparator") + " ");
  return /* @__PURE__ */ t(
    _e,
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
        /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(B, { variant: "body" }) }),
        /* @__PURE__ */ u(Ue, { children: [
          /* @__PURE__ */ t(B, { variant: "body" }),
          /* @__PURE__ */ t(B, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ u(q, { children: [
        /* @__PURE__ */ u("span", { className: "mds-issue-proposal-card-header", children: [
          /* @__PURE__ */ t("span", { className: "mds-issue-proposal-card-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(ka, { size: 20 }) }),
          /* @__PURE__ */ t("span", { children: g })
        ] }),
        /* @__PURE__ */ t(Ue, { children: /* @__PURE__ */ t("dl", { className: "mds-issue-proposal-card-list", children: n.map((x) => /* @__PURE__ */ u("div", { className: "mds-issue-proposal-card-row", children: [
          /* @__PURE__ */ t("dt", { className: "mds-type-caption", children: x.key }),
          /* @__PURE__ */ t("dd", { className: "mds-type-body", children: x.value })
        ] }, x.key)) }) }),
        a === "owner" ? d !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-issue-proposal-card-decided mds-type-label-strong", children: d }) : /* @__PURE__ */ u(q, { children: [
          /* @__PURE__ */ u("span", { className: "mds-issue-proposal-card-actions", children: [
            r,
            s
          ] }),
          i ? /* @__PURE__ */ t("span", { className: "mds-issue-proposal-card-result mds-type-caption", children: i }) : null
        ] }) : /* @__PURE__ */ t(re, { tone: "waiting", label: l("issue.awaitingOwner") })
      ] })
    }
  );
}
const jo = ["owner", "driver", "decided", "loading"];
function Rs(e) {
  return `+962${e.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function Os({
  value: e,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: s = !1,
  className: i,
  id: d,
  style: o,
  ref: m,
  ...c
}) {
  const h = Rs(e);
  return s ? /* @__PURE__ */ u(
    "div",
    {
      ref: m,
      id: d,
      style: o,
      className: ["mds-contact-bar", "mds-contact-bar--locked", i].filter(Boolean).join(" "),
      "data-ds-check": "contact-bar",
      "aria-label": l("contact.marketNote"),
      ...c,
      children: [
        /* @__PURE__ */ u("div", { className: "mds-contact-bar-row", children: [
          /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" }),
          /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" })
        ] }),
        r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: l("contact.marketNote") }) : null
      ]
    }
  ) : /* @__PURE__ */ u(
    "div",
    {
      ref: m,
      id: d,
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
              "aria-label": l("sr.contactCall", { name: n }),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Oa, { size: 20 }) }),
                l("contact.call")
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
              "aria-label": l("sr.contactWhatsapp", { name: n }),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(qa, { size: 20 }) }),
                l("contact.whatsapp")
              ]
            }
          )
        ] }),
        r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: l("contact.marketNote") }) : null
      ]
    }
  );
}
const Ho = ["plain", "market", "driver", "locked"];
function Co({
  mode: e,
  value: n,
  onChange: a,
  error: r,
  readOnly: s = !1,
  density: i = "regular",
  action: d,
  state: o = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = o === "loading", g = !!n, k = [
    l("evidence.title"),
    e === "photo" ? l(g ? "evidence.photoTaken" : "evidence.photoMissing") : "",
    e === "code" ? l(n ? "evidence.entered" : "evidence.codeLabel") : "",
    e === "owner" ? l("evidence.ownerSentence") : ""
  ].filter(Boolean).join(l("sr.listSeparator"));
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
        /* @__PURE__ */ t("span", { className: "mds-evidence-slot-title", children: l("evidence.title") }),
        f ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-tile", "aria-hidden": "true", children: /* @__PURE__ */ t(B, { variant: "body" }) }) : e === "photo" ? g ? /* @__PURE__ */ u("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: [
          /* @__PURE__ */ t("img", { className: "mds-media-fill", src: n, alt: l("evidence.photoTaken") }),
          s ? null : /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-evidence-slot-redo",
              "aria-label": l("evidence.retake"),
              onClick: () => a?.(""),
              children: /* @__PURE__ */ t(Mt, { size: 20 })
            }
          )
        ] }) : s ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: /* @__PURE__ */ t("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: l("evidence.photoMissing") }) }) : /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "mds-evidence-slot-tile",
            "aria-label": l("evidence.takePhoto"),
            onClick: () => a?.("pending"),
            children: [
              /* @__PURE__ */ t("span", { "aria-hidden": "true", children: /* @__PURE__ */ t(Tt, { size: 24 }) }),
              /* @__PURE__ */ t("span", { children: l("evidence.takePhoto") })
            ]
          }
        ) : e === "code" ? s ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: n ? l("evidence.entered") : "—" }) : /* @__PURE__ */ t(
          Ye,
          {
            label: l("evidence.codeLabel"),
            value: n ?? "",
            inputMode: "numeric",
            state: r ? "error" : "idle",
            caption: r,
            onChange: (x) => a?.(x)
          }
        ) : /* @__PURE__ */ u(q, { children: [
          /* @__PURE__ */ t("span", { className: "mds-evidence-slot-owner mds-type-body", children: l("evidence.ownerSentence") }),
          !s && d ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-action", children: d }) : null
        ] })
      ]
    }
  );
}
const To = [
  "photoEmpty",
  "photoTaken",
  "code",
  "codeError",
  "owner",
  "readOnly",
  "loading"
];
function bt({
  label: e,
  value: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...d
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
      ...d,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-location-slot-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(_a, { size: 20 }) }),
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
            "aria-label": l("sr.openMaps"),
            children: [
              l("location.openMaps"),
              /* @__PURE__ */ t("span", { "aria-hidden": "true", children: /* @__PURE__ */ t(Ke, { size: 16 }) })
            ]
          }
        ) : null
      ]
    }
  );
}
const Zo = ["origin", "destination", "empty"];
function $o({
  label: e,
  origin: n,
  destination: a,
  owner: r,
  phone: s,
  items: i,
  value: d,
  stage: o = "active",
  evidence: m = !1,
  action: c,
  quote: h,
  proposal: p,
  state: b = "idle",
  className: f,
  id: g,
  style: k,
  ref: x,
  ...v
}) {
  return b === "loading" ? /* @__PURE__ */ u("div", { className: "mds-driver-job mds-driver-job--loading", "aria-busy": "true", id: g, style: k, ref: x, ...v, children: [
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(B, { variant: "body" }) }),
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(B, { variant: "caption" }) }),
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(B, { variant: "body" }) })
  ] }) : /* @__PURE__ */ u(
    "div",
    {
      ref: x,
      id: g,
      style: k,
      className: ["mds-driver-job", f].filter(Boolean).join(" "),
      "data-ds-check": "driver-job-card",
      ...v,
      children: [
        /* @__PURE__ */ t("h3", { className: "mds-driver-job-title", children: `${l("delivery.to")} ${e}` }),
        /* @__PURE__ */ t(bt, { label: l("delivery.fromWord"), value: n }),
        /* @__PURE__ */ t(bt, { label: l("delivery.to"), value: a }),
        /* @__PURE__ */ t(Os, { value: s, label: r, density: "large" }),
        /* @__PURE__ */ t(Es, { items: i, value: d }),
        o === "awaiting-owner" && p ? /* @__PURE__ */ t("div", { className: "mds-driver-job-action", children: p }) : /* @__PURE__ */ u("div", { className: "mds-driver-job-action", children: [
          o === "quoting" ? h : null,
          o === "active" && m ? m : null,
          c
        ] })
      ]
    }
  );
}
const Io = [
  "quoting",
  "active",
  "blocked",
  "awaitingOwner",
  "loading"
], zs = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, qs = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function Vo({
  tone: e,
  caption: n,
  children: a,
  className: r,
  id: s,
  style: i,
  ref: d,
  ...o
}) {
  const m = l(zs[e]), c = a ?? (e === "waiting" ? l("driver.pendingSentence") : null);
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      id: s,
      style: i,
      role: "group",
      "aria-label": [m, c ?? "", e === "rejected" ? n ?? "" : ""].filter(Boolean).join(l("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...o,
      children: [
        /* @__PURE__ */ t(re, { tone: qs[e], label: m }),
        c ? /* @__PURE__ */ t("p", { className: "mds-driver-approval-sentence mds-type-body", children: c }) : null,
        e === "rejected" ? /* @__PURE__ */ t(Ue, { children: /* @__PURE__ */ t("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const Lo = ["waiting", "approved", "rejected"];
function Fo({
  label: e,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: s,
  image: i,
  unavailable: d = !1,
  locked: o = !1,
  onPress: m,
  state: c = "idle",
  className: h,
  id: p,
  style: b,
  ref: f,
  ...g
}) {
  const k = c === "loading", { isPressed: x, pressProps: v } = M({ onPress: m, disabled: k });
  if (k)
    return /* @__PURE__ */ u("div", { className: "mds-listing-card mds-listing-card--loading", "aria-busy": "true", id: p, style: b, children: [
      /* @__PURE__ */ t("span", { className: "mds-listing-card-figure", children: /* @__PURE__ */ t(B, { variant: "body" }) }),
      /* @__PURE__ */ u("span", { className: "mds-listing-card-body", children: [
        /* @__PURE__ */ t(B, { variant: "body" }),
        /* @__PURE__ */ t(B, { variant: "caption" })
      ] })
    ] });
  const y = [
    e,
    d ? l("listing.unavailable") : o ? "" : n !== void 0 ? G(n, { texts: D() }).aria : "",
    d || o || n !== void 0 ? `${a ?? ""}` : "",
    s ?? ""
  ].filter(Boolean).join(l("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "button",
    {
      ref: f,
      type: "button",
      id: p,
      style: b,
      className: [
        "mds-listing-card",
        x ? "mds-listing-card--pressed" : "",
        h
      ].filter(Boolean).join(" "),
      "aria-label": y,
      "data-ds-check": "listing-card",
      ...v,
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
          d ? /* @__PURE__ */ t(re, { tone: "neutral", label: l("listing.unavailable") }) : o ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ u("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: l("listing.from") }) : null,
            /* @__PURE__ */ t("span", { className: "mds-number-lg", children: G(n, { texts: D() }).display }),
            a ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: l("listing.perUnit", { unit: a }) }) : null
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
const Do = [
  "photo",
  "smallPhoto",
  "noPhoto",
  "tiers",
  "unavailable",
  "locked",
  "loading"
], te = 1, Oe = 4, Be = 1.5, Ys = 2, _s = 8, Me = (e, n, a) => Math.min(a, Math.max(n, e));
function Eo({
  items: e,
  value: n,
  onChange: a,
  mode: r = "inline",
  onDismiss: s,
  className: i,
  id: d,
  style: o,
  ref: m,
  ...c
}) {
  const h = V(null), p = Math.max(0, Math.min(n ?? 0, e.length - 1)), b = e.length <= 1;
  _(() => {
    const k = h.current;
    if (!k) return;
    const x = k.children[p];
    x && typeof k.scrollTo == "function" && k.scrollTo({ left: x.offsetLeft, behavior: "smooth" });
  }, [p]);
  const f = () => {
    const k = h.current;
    if (!k || !a) return;
    const x = Math.round(k.scrollLeft / Math.max(k.clientWidth, 1));
    x !== p && x >= 0 && x < e.length && a(x);
  }, g = (k) => {
    const x = p + k;
    x >= 0 && x < e.length && a?.(x);
  };
  return r === "viewer" ? /* @__PURE__ */ t(
    Us,
    {
      items: e,
      current: p,
      onChange: a,
      onDismiss: s,
      className: i,
      id: d,
      style: o,
      ref: m,
      ...c
    }
  ) : /* @__PURE__ */ u(
    "div",
    {
      ref: m,
      id: d,
      style: o,
      role: "region",
      "aria-roledescription": l("sr.galleryRegion"),
      className: ["mds-gallery", b ? "mds-gallery--single" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "gallery",
      ...c,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-gallery-strip", ref: h, onScroll: b ? void 0 : f, children: e.map((k, x) => /* @__PURE__ */ t(
          "div",
          {
            className: "mds-gallery-item",
            role: "img",
            "aria-label": l("gallery.imageOf", { current: x + 1, total: e.length }) + (k.caption ? `${l("sr.listSeparator")}${k.caption}` : ""),
            children: /* @__PURE__ */ t("img", { className: "mds-gallery-photo", src: k.value, alt: "", "aria-hidden": "true", loading: "lazy" })
          },
          `${k.value}-${x}`
        )) }),
        b ? null : /* @__PURE__ */ u(q, { children: [
          /* @__PURE__ */ t("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: e.map((k, x) => /* @__PURE__ */ t(
            "span",
            {
              className: ["mds-gallery-dot", x === p ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
            },
            `${k.value}-dot-${x}`
          )) }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => g(-1), children: l("gallery.prev") }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => g(1), children: l("gallery.next") })
        ] })
      ]
    }
  );
}
function Us({
  items: e,
  current: n,
  onChange: a,
  onDismiss: r,
  className: s,
  id: i,
  style: d,
  ref: o,
  ...m
}) {
  const [c, h] = S(te), [p, b] = S({ x: 0, y: 0 }), [f, g] = S("loading"), [k, x] = S(0), [v, y] = S(!1), N = V(null), w = V(null), j = V(/* @__PURE__ */ new Map()), A = V(0), E = V(te), H = V(0), L = V(null);
  _(() => (w.current = document.activeElement, N.current?.focus(), () => {
    const F = w.current;
    F instanceof HTMLElement && F.focus();
  }), []);
  const I = (F) => {
    if (c !== te) return;
    const Z = n + F;
    Z >= 0 && Z < e.length && (a?.(Z), g("loading"));
  }, P = (F) => {
    h((Z) => {
      const W = Me(Z * F, te, Oe);
      return W === te && b({ x: 0, y: 0 }), W;
    });
  }, T = () => {
    v || (y(!0), window.setTimeout(() => r?.(), 200));
  };
  _(() => {
    const F = (Z) => {
      Z.key === "Escape" ? (Z.stopPropagation(), T()) : Z.key === "+" || Z.key === "=" ? P(Be) : Z.key === "-" ? P(1 / Be) : Z.key === "ArrowLeft" ? I(1) : Z.key === "ArrowRight" && I(-1);
    };
    return window.addEventListener("keydown", F), () => window.removeEventListener("keydown", F);
  }, [c, n]);
  const R = (F) => {
    if (j.current.set(F.pointerId, { x: F.clientX, y: F.clientY }), j.current.size === 2) {
      const [Z, W] = Array.from(j.current.values());
      A.current = Math.hypot(Z.x - W.x, Z.y - W.y), E.current = c, L.current = null;
    } else
      L.current = { x: F.clientX, y: F.clientY, zoom: c, pan: p, t: performance.now() };
  }, z = (F) => {
    if (!j.current.has(F.pointerId)) return;
    if (j.current.set(F.pointerId, { x: F.clientX, y: F.clientY }), j.current.size >= 2 && A.current > _s) {
      const [se, le] = Array.from(j.current.values()), pe = Math.hypot(se.x - le.x, se.y - le.y);
      h(Me(E.current * pe / A.current, te, Oe));
      return;
    }
    const Z = L.current;
    if (!Z) return;
    const W = F.clientX - Z.x, me = F.clientY - Z.y;
    if (Z.zoom > te) {
      const se = (Z.zoom - 1) * 160, le = (Z.zoom - 1) * 120;
      b({ x: Me(Z.pan.x + W, -se, se), y: Me(Z.pan.y + me, -le, le) });
      return;
    }
    Math.abs(me) > Math.abs(W) && x(Math.max(0, me));
  }, C = (F) => {
    const Z = j.current.delete(F.pointerId);
    if (j.current.size > 0) return;
    const W = L.current;
    if (L.current = null, !Z || !W) return;
    const me = F.clientX - W.x, se = F.clientY - W.y;
    if (W.zoom > te) return;
    if (Math.abs(se) > Math.abs(me)) {
      const pe = Math.max(1, performance.now() - W.t), Ot = se > 0 && se / pe >= 0.6;
      se > 0 && (se > 234 || Ot) && T(), x(0);
      return;
    }
    if (Math.abs(me) > 40) {
      I(me > 0 ? 1 : -1);
      return;
    }
    const le = performance.now();
    if (le - H.current < 300) {
      const pe = c === te ? Ys : te;
      h(pe), b(pe === te ? { x: 0, y: 0 } : p), H.current = 0;
    } else
      H.current = le;
  }, $ = e[n], X = k > 0 ? `translateY(${k}px)` : "";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: o,
      id: i,
      style: d,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": l("editor.photos"),
      className: [
        "mds-gallery-viewer",
        v ? "mds-gallery-viewer--closing" : "",
        s
      ].filter(Boolean).join(" "),
      "data-ds-sheet-level": "2",
      "data-ds-check": "gallery-viewer",
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-gallery-viewer-bg", "aria-hidden": "true", style: { opacity: 1 - Math.min(k / 600, 0.8) } }),
        /* @__PURE__ */ u("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ t("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${e.length}` }),
          /* @__PURE__ */ t(Q, { label: l("gallery.close"), onPress: T, className: "mds-gallery-viewer-close", ref: N, children: /* @__PURE__ */ t(Pt, { size: 20 }) })
        ] }),
        /* @__PURE__ */ u(
          "div",
          {
            className: "mds-gallery-viewer-stage",
            style: { transform: X },
            onPointerDown: R,
            onPointerMove: z,
            onPointerUp: C,
            onPointerCancel: C,
            children: [
              f === "failed" ? /* @__PURE__ */ u("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ t(jt, { size: 24 }),
                /* @__PURE__ */ t("span", { className: "mds-type-caption", children: l("gallery.loadFailed") })
              ] }) : /* @__PURE__ */ t(
                "img",
                {
                  className: "mds-gallery-viewer-photo",
                  src: $?.value,
                  alt: l("gallery.imageOf", { current: n + 1, total: e.length }) + ($?.caption ? `${l("sr.listSeparator")}${$.caption}` : ""),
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
              label: l("gallery.zoomOut"),
              disabled: c <= te,
              onPress: () => P(1 / Be),
              children: /* @__PURE__ */ t(Ja, { size: 24 })
            }
          ),
          /* @__PURE__ */ t(
            Q,
            {
              label: l("gallery.zoomIn"),
              disabled: c >= Oe,
              onPress: () => P(Be),
              children: /* @__PURE__ */ t(Ka, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const Ro = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function Oo({
  items: e,
  locked: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...d
}) {
  return n ? /* @__PURE__ */ u(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      "aria-label": l("tier.tableName"),
      className: ["mds-price-tier-table-locked", a].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...d,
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
      ...d,
      children: [
        /* @__PURE__ */ t("caption", { children: l("tier.tableName") }),
        /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ u("tr", { children: [
          /* @__PURE__ */ t("th", { scope: "col", children: l("tier.from") }),
          /* @__PURE__ */ t("th", { scope: "col", children: l("tier.to") }),
          /* @__PURE__ */ t("th", { scope: "col", children: l("tier.pricePerUnit") })
        ] }) }),
        /* @__PURE__ */ t("tbody", { children: e.map((o, m) => {
          const c = m === e.length - 1;
          return /* @__PURE__ */ u("tr", { children: [
            /* @__PURE__ */ t("td", { children: o.from }),
            /* @__PURE__ */ t("td", { children: c || o.to === void 0 ? l("tier.andAbove") : o.to }),
            /* @__PURE__ */ t("td", { children: G(o.price, { texts: D() }).display })
          ] }, `${o.from}-${m}`);
        }) })
      ]
    }
  );
}
const zo = ["plain", "locked"];
function gt(e) {
  return e === 1 ? l("supplier.oneOffer") : e === 2 ? l("supplier.twoOffers") : e >= 3 && e <= 10 ? l("supplier.offers", { n: e }) : l("supplier.offersMany", { n: e });
}
function qo({
  label: e,
  caption: n,
  items: a,
  approved: r = !1,
  state: s = "idle",
  className: i,
  id: d,
  style: o,
  ref: m,
  ...c
}) {
  const h = s === "loading", p = [
    e,
    r ? l("quote.approved") : "",
    n ?? "",
    a !== void 0 ? gt(a) : ""
  ].filter(Boolean).join(l("sr.listSeparator"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: d,
      style: o,
      "aria-label": p,
      className: ["mds-supplier-header", h ? "mds-supplier-header--loading" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "supplier-header",
      ...c,
      children: h ? /* @__PURE__ */ u(q, { children: [
        /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t(B, { variant: "mark" }) }),
        /* @__PURE__ */ u("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t(B, { variant: "body" }),
          /* @__PURE__ */ t(B, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ u(q, { children: [
        /* @__PURE__ */ t(O, { value: e, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ u("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t("h1", { className: "mds-supplier-header-name", children: e }),
          n || a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-caption mds-type-caption", children: [n, a !== void 0 ? gt(a) : ""].filter(Boolean).join(` ${l("sr.listSeparator")} `) }) : null
        ] })
      ] })
    }
  );
}
const Yo = ["plain", "approved", "loading"];
function _o({
  items: e,
  value: n,
  caption: a,
  onDismiss: r,
  onChange: s,
  save: i,
  className: d,
  id: o,
  style: m,
  ref: c,
  ...h
}) {
  const [p, b] = S(n ?? -1), [f, g] = S(a ?? ""), [k, x] = S(!1), v = () => {
    if (p < 0) {
      x(!0);
      return;
    }
    s?.(p, f);
  };
  return /* @__PURE__ */ t(
    oe,
    {
      label: l("report.title"),
      onDismiss: r,
      className: d,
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
            "aria-label": l("report.title"),
            children: e.map((y, N) => /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": p === N,
                className: "mds-report-sheet-reason",
                onClick: () => {
                  b(N), x(!1);
                },
                children: [
                  /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-label mds-type-body", children: y }),
                  p === N ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(ge, { size: 20 }) }) : null
                ]
              },
              y
            ))
          }
        ),
        k ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-error mds-type-caption", role: "alert", children: l("report.chooseReason") }) : null,
        /* @__PURE__ */ t(
          et,
          {
            label: l("report.details"),
            caption: l("report.detailsOptional"),
            value: f,
            onChange: g
          }
        ),
        i,
        /* @__PURE__ */ t(
          Se,
          {
            label: l("report.send"),
            onPress: v
          }
        )
      ] })
    }
  );
}
const Uo = ["idle", "chosen", "error"];
function Wo({
  editing: e = !1,
  draft: n,
  onDismiss: a,
  onChange: r,
  photos: s,
  tiers: i,
  save: d,
  className: o,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const [b, f] = S(n?.label ?? ""), [g, k] = S(n?.unit ?? ""), [x, v] = S(String(n?.price ?? "")), [y, N] = S(n?.mode ?? "single"), [w, j] = S(n?.available ?? !0), [A, E] = S(n?.caption ?? ""), [H, L] = S({}), I = V(null), P = () => {
    const T = {};
    if (b.trim() || (T.name = l("editor.nameRequired")), g.trim() || (T.unit = l("editor.unitRequired")), y === "single" && !x.trim() && (T.price = l("editor.priceRequired")), L(T), Object.keys(T).length > 0) {
      I.current?.focus();
      return;
    }
    r?.({
      label: b.trim(),
      unit: g.trim(),
      mode: y,
      price: y === "single" ? Number(x) : void 0,
      items: n?.items,
      available: w,
      caption: A
    });
  };
  return /* @__PURE__ */ t(
    oe,
    {
      label: l(e ? "editor.editTitle" : "editor.newTitle"),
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
          Ye,
          {
            label: l("editor.listingName"),
            value: b,
            state: H.name ? "error" : "idle",
            caption: H.name,
            onChange: f
          }
        ),
        /* @__PURE__ */ t(
          Ye,
          {
            label: l("editor.unit"),
            value: g,
            placeholder: l("editor.unitHint"),
            state: H.unit ? "error" : "idle",
            caption: H.unit,
            onChange: k
          }
        ),
        /* @__PURE__ */ t(
          nt,
          {
            label: l("editor.priceMode"),
            leading: [
              { value: "single", label: l("editor.singlePrice") },
              { value: "tiers", label: l("editor.tiers") }
            ],
            value: y,
            onChange: (T) => N(T)
          }
        ),
        y === "single" ? /* @__PURE__ */ t(
          ur,
          {
            label: l("editor.pricePerUnit"),
            value: x,
            state: H.price ? "error" : "idle",
            caption: H.price,
            onChange: v
          }
        ) : i,
        /* @__PURE__ */ t(ir, { label: l("editor.available"), selected: w, onChange: j }),
        /* @__PURE__ */ t(
          et,
          {
            label: l("editor.description"),
            caption: l("report.detailsOptional"),
            value: A,
            onChange: E
          }
        ),
        d,
        /* @__PURE__ */ t(
          Se,
          {
            label: l(e ? "editor.sendEdit" : "editor.sendReview"),
            onPress: P
          }
        )
      ] })
    }
  );
}
const Go = ["new", "editing", "tiers", "errors"], Ws = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, Gs = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
};
function Qo({
  tone: e,
  caption: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...d
}) {
  if (e === "rejected" && !n)
    throw new Error("ListingStatusBadge: rejected requires its reason caption (rule Q1)");
  const o = l(Ws[e]);
  return /* @__PURE__ */ u(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      role: "status",
      "aria-label": [o, e === "rejected" ? n ?? "" : ""].filter(Boolean).join(l("sr.listSeparator")),
      className: ["mds-listing-status", a].filter(Boolean).join(" "),
      "data-ds-check": "listing-status-badge",
      ...d,
      children: [
        /* @__PURE__ */ t(re, { tone: Gs[e], label: o }),
        e === "rejected" && n ? /* @__PURE__ */ t("span", { className: "mds-listing-status-reason mds-type-caption", children: n }) : null
      ]
    }
  );
}
const Ko = ["waiting", "done", "rejected"];
export {
  Se as ActionBar,
  Ui as ActionBarStates,
  ko as AgendaList,
  xo as AgendaListStates,
  ur as AmountField,
  Fi as AmountFieldStates,
  Di as AmountKeypad,
  Ei as AmountKeypadStates,
  ti as AmountVisibilityProvider,
  sr as AmountVisibilityToggle,
  Hi as AmountVisibilityToggleStates,
  Sn as AmountsHiddenIcon,
  wn as AmountsShownIcon,
  fi as AppointmentIcon,
  Id as AskButton,
  Vd as AskButtonStates,
  hn as AskSymbolIcon,
  Bn as BackIcon,
  Sa as BackspaceIcon,
  be as Button,
  _i as ButtonStates,
  Ct as CalendarIcon,
  Tt as CameraIcon,
  Ni as ChartIcon,
  Ci as Checkbox,
  Ti as CheckboxStates,
  we as ClearIcon,
  Je as ClockIcon,
  Pt as CloseIcon,
  cs as ConfirmSheet,
  hd as ConfirmSheetStates,
  Os as ContactBar,
  Ho as ContactBarStates,
  Rd as ContextBar,
  Od as ContextBarStates,
  jt as DangerIcon,
  Ki as DatePicker,
  Xi as DatePickerStates,
  Ji as DateQuickChips,
  ed as DateQuickChipsStates,
  bo as DayTimeline,
  go as DayTimelineStates,
  oo as DebtCard,
  lo as DebtCardStates,
  ui as DebtIcon,
  co as DebtSummary,
  mo as DebtSummaryStates,
  wo as DeliveryRequestCard,
  Ao as DeliveryRequestCardStates,
  mi as DeltaDownIcon,
  ci as DeltaUpIcon,
  _n as DraftIcon,
  Vo as DriverApprovalStatus,
  Lo as DriverApprovalStatusStates,
  $o as DriverJobCard,
  Io as DriverJobCardStates,
  ad as DurationPicker,
  rd as DurationPickerStates,
  Ie as EmptyState,
  sd as EmptyStateStates,
  aa as EntityApprovedIcon,
  O as EntityMark,
  id as EntityMarkStates,
  sa as EntityPendingIcon,
  Co as EvidenceSlot,
  To as EvidenceSlotStates,
  St as ExpandIcon,
  Vn as FieldErrorIcon,
  wi as FileIcon,
  vd as FilterChips,
  yd as FilterChipsStates,
  Ke as ForwardIcon,
  ca as FundBankIcon,
  ro as FundCard,
  so as FundCardStates,
  oa as FundCashIcon,
  md as FundPicker,
  ud as FundPickerStates,
  ua as FundWalletIcon,
  Eo as Gallery,
  Ro as GalleryStates,
  Md as HeroSurface,
  jd as HeroSurfaceStates,
  Q as IconButton,
  qi as IconButtonStates,
  ea as InfoIcon,
  Xd as InlineBanner,
  Jd as InlineBannerStates,
  Mo as IssueProposalCard,
  jo as IssueProposalCardStates,
  ka as JobFailedIcon,
  Es as JobTrack,
  Bo as JobTrackStates,
  rn as LONG_PRESS_MS,
  ai as LayersProvider,
  Ai as LinkIcon,
  Fo as ListingCard,
  Do as ListingCardStates,
  Wo as ListingEditor,
  Go as ListingEditorStates,
  Qo as ListingStatusBadge,
  Ko as ListingStatusBadgeStates,
  bt as LocationSlot,
  Zo as LocationSlotStates,
  Xn as LockedIcon,
  _a as MapPinIcon,
  Ms as Metric,
  Zd as MetricSmall,
  $d as MetricSmallStates,
  Td as MetricStates,
  Za as MicIcon,
  Ma as MinusIcon,
  K as Money,
  ji as MoneyStates,
  Nr as MonthGrid,
  Yi as MonthGridStates,
  Ft as MonthSheet,
  Mt as MoreIcon,
  Fa as MovementInIcon,
  Ea as MovementOutIcon,
  eo as MovementRow,
  to as MovementRowStates,
  Ri as MovementTypeControl,
  Oi as MovementTypeControlStates,
  kn as NavDeliveryIcon,
  di as NavFinanceIcon,
  li as NavMarketIcon,
  oi as NavOrdersIcon,
  ii as NavTodayIcon,
  Si as NoteIcon,
  Ld as NotificationsButton,
  Fd as NotificationsButtonStates,
  yn as NotificationsIcon,
  Hd as ObjectCard,
  Cd as ObjectCardStates,
  xe as ObjectRow,
  dd as ObjectRowStates,
  Qn as OfflineIcon,
  uo as OrderCard,
  ho as OrderCardStates,
  pi as OrderIcon,
  _d as PageHeader,
  Ud as PageHeaderStates,
  ld as PartyPicker,
  cd as PartyPickerStates,
  Bi as PauseIcon,
  Ts as PaymentProgress,
  io as PaymentProgressStates,
  Hr as PeriodSwitcher,
  Qi as PeriodSwitcherStates,
  Oa as PhoneIcon,
  fd as PhotoUploader,
  bd as PhotoUploaderStates,
  Ht as PlusIcon,
  bi as PriceTierIcon,
  Oo as PriceTierTable,
  zo as PriceTierTableStates,
  Dd as ProjectSwitcher,
  Ed as ProjectSwitcherStates,
  br as QuantityStepper,
  zi as QuantityStepperStates,
  So as QuoteCard,
  Po as QuoteCardStates,
  hi as QuoteIcon,
  Mi as RTL_FLIP_ICONS,
  Zi as Radio,
  $i as RadioStates,
  ki as ReportIcon,
  _o as ReportSheet,
  Uo as ReportSheetStates,
  Wn as RetryIcon,
  gi as ReviewIcon,
  Wd as SaveState,
  Gd as SaveStateStates,
  dr as SearchField,
  Vi as SearchFieldStates,
  Zn as SearchIcon,
  Ad as Section,
  Sd as SectionStates,
  nt as SegmentedControl,
  Wi as SegmentedControlStates,
  ge as SelectedIcon,
  vi as SendIcon,
  oe as Sheet,
  Gi as SheetStates,
  B as Skeleton,
  od as SkeletonStates,
  Pi as SlidersIcon,
  vo as SlotPicker,
  yo as SlotPickerStates,
  re as StatusBadge,
  pd as StatusBadgeStates,
  Fs as StatusTrack,
  No as StatusTrackStates,
  Ia as StopIcon,
  qo as SupplierHeader,
  Yo as SupplierHeaderStates,
  _e as Surface,
  Nd as SurfaceStates,
  qd as TabBar,
  Yd as TabBarStates,
  zd as TabBarTab,
  yi as TableIcon,
  et as TextArea,
  Li as TextAreaStates,
  Ye as TextField,
  xd as TextFieldStates,
  Pd as Tile,
  Bd as TileStates,
  td as TimePicker,
  nd as TimePickerStates,
  Qd as Toast,
  Kd as ToastStates,
  ir as Toggle,
  Ii as ToggleStates,
  Bt as ToneDoneIcon,
  qn as ToneInfoIcon,
  Xe as ToneProblemIcon,
  Rn as ToneWaitingIcon,
  pa as TransferIcon,
  no as TransferRow,
  ao as TransferRowStates,
  xi as TrashIcon,
  gd as VoiceInput,
  kd as VoiceInputStates,
  po as WeekStrip,
  fo as WeekStripStates,
  Ue as Well,
  wd as WellStates,
  qa as WhatsappIcon,
  Ka as ZoomInIcon,
  Ja as ZoomOutIcon,
  Wt as ar,
  Ut as arBase,
  vr as currentPeriod,
  ne as dateKey,
  tt as daysInMonth,
  U as epochDays,
  Y as formatDateParts,
  qe as formatDuration,
  G as formatMoney,
  It as formatPeriod,
  Jt as formatTime12,
  Dt as formatTimeValue,
  he as fromEpochDays,
  D as getMoneyTexts,
  xt as getToken,
  yr as isSamePeriod,
  xr as monthEndOf,
  $t as monthStartOf,
  mr as normalizeAmount,
  $e as normalizePeriod,
  gt as offersCountWord,
  ei as overriddenText,
  Xs as overrideTexts,
  de as parseDateParts,
  je as periodEnd,
  yt as pluralAr,
  vt as pluralNouns,
  Js as resetTextOverrides,
  Ae as startOfToday,
  it as stepPeriod,
  l as t,
  Rs as toInternational,
  ce as tokens,
  ie as useAmountVisibility,
  ni as useCountUp,
  si as useOpenSheetCount,
  At as usePendingDelay,
  M as usePress,
  ri as useSheetLayer,
  on as useVisualViewport,
  Zt as weekStartOf
};
