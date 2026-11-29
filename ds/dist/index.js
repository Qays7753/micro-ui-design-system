import { jsx as n, jsxs as p, Fragment as ne } from "react/jsx-runtime";
import { useMemo as ge, useContext as We, createContext as kt, useState as A, useRef as F, useCallback as Q, useEffect as q, useReducer as Yt, useId as Ze, useLayoutEffect as Ge, isValidElement as xt, Fragment as vt, Children as qt } from "react";
const de = {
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
function ye(e) {
  let t = de;
  for (const a of e.split("."))
    t = t[a];
  return t;
}
const Ut = {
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
  // ---------------------------------------------------------------------------
};
let $e = {};
function Yi(e) {
  $e = { ...e };
}
function qi() {
  $e = {};
}
function Ui(e) {
  return $e[e];
}
function m(e, t) {
  let a = $e[e] ?? Ut[e].text;
  if (t)
    for (const [r, i] of Object.entries(t))
      a = a.replaceAll(`{${r}}`, String(i));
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
function U() {
  return {
    unit: m("money.unit"),
    minus: m("money.ariaMinus"),
    dinar: m("money.ariaDinar"),
    fils: m("money.ariaFils"),
    and: m("money.ariaAnd"),
    forYou: m("money.forYou"),
    againstYou: m("money.againstYou"),
    hidden: m("money.ariaHidden"),
    missing: m("money.ariaMissing"),
    hiddenGlyph: m("money.hiddenGlyph"),
    missingGlyph: m("money.missing")
  };
}
const Wt = new Intl.PluralRules("ar");
function Nt(e, t) {
  switch (Wt.select(e)) {
    case "zero":
      return t.zero;
    case "one":
      return t.one;
    case "two":
      return t.two;
    case "few":
      return `${e} ${t.few}`;
    case "many":
      return `${e} ${t.many}`;
    default:
      return `${e} ${t.many}`;
  }
}
const Kt = "ص", Qt = "م";
function at(e) {
  return `${e < 10 ? "0" : ""}${e}`;
}
function Xt(e) {
  return e instanceof Date ? { h: e.getHours(), m: e.getMinutes() } : e;
}
function Wi(e) {
  const { h: t, m: a } = Xt(e), r = t < 12 ? Kt : Qt, i = t % 12 === 0 ? 12 : t % 12;
  return `${at(i)}:${at(a)} ${r}`;
}
const Le = "−", Jt = "+", ke = 3;
function en(e) {
  const t = String(e).trim(), a = t.startsWith("-"), r = a ? t.slice(1) : t, [i = "0", s = ""] = r.split("."), o = i.replace(/[^0-9]/g, "") || "0", d = (s + "000").slice(0, ke), l = BigInt(o) * 10n ** BigInt(ke) + BigInt(d || "0");
  return { negative: a, fils: l };
}
function tn(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function nn(e) {
  const t = 10n ** BigInt(ke), a = e / t, r = e % t;
  return {
    int: tn(a.toString()),
    frac: r === 0n ? "" : `.${r.toString().padStart(ke, "0")}`
  };
}
function De(e, t) {
  const a = 10n ** BigInt(ke), r = e / a, i = e % a;
  let s = `${r.toString()} ${t.dinar}`;
  return i !== 0n && (s += ` ${t.and}${i.toString()} ${t.fils}`), s;
}
function xe(e, t) {
  const a = t.texts;
  if (e == null)
    return {
      missing: !0,
      hidden: !1,
      debt: t.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: "",
      debtWord: t.debt === "forYou" ? a.forYou : t.debt === "againstYou" ? a.againstYou : "",
      display: a.missingGlyph,
      aria: a.missing
    };
  if (t.hidden) {
    const h = t.debt === "forYou" ? a.forYou : t.debt === "againstYou" ? a.againstYou : "", b = h ? `${h} ${a.hiddenGlyph} ${a.unit}` : `${a.hiddenGlyph} ${a.unit}`;
    return {
      missing: !1,
      hidden: !0,
      debt: t.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: a.unit,
      debtWord: h,
      display: b,
      aria: a.hidden
    };
  }
  const { negative: i, fils: s } = en(e), o = nn(s), d = t.debt === "forYou" ? a.forYou : t.debt === "againstYou" ? a.againstYou : "", l = d ? "" : t.flow === "in" ? Jt : t.flow === "out" ? Le : t.flow === "transfer" ? "" : i ? Le : "", c = `${l}${o.int}${o.frac}`, f = d ? `${d} ${c} ${a.unit}` : `${c} ${a.unit}`;
  let u;
  return d ? u = `${d} ${De(s, a)}` : l === Le ? u = `${a.minus} ${De(s, a)}` : u = De(s, a), {
    missing: !1,
    hidden: !1,
    debt: t.debt ?? null,
    sign: l,
    int: o.int,
    frac: o.frac,
    unit: a.unit,
    debtWord: d,
    display: f,
    aria: u
  };
}
const wt = kt({ hidden: !1 });
function an({ children: e, hidden: t = !1 }) {
  const a = ge(() => ({ hidden: t }), [t]);
  return /* @__PURE__ */ n(wt.Provider, { value: a, children: e });
}
function le() {
  const { hidden: e } = We(wt);
  return { hidden: e, visible: !e };
}
const rn = 500, sn = ye("motion.press-cancel-px");
function M(e = {}) {
  const { onPress: t, onLongPress: a, disabled: r } = e, [i, s] = A(!1), o = F(null), d = F(null), l = F(!1), c = Q(() => {
    d.current !== null && (clearTimeout(d.current), d.current = null);
  }, []), f = Q(() => {
    c(), o.current = null, l.current = !1, s(!1);
  }, [c]), u = Q(
    (g) => {
      if (!r && !(g.pointerType === "mouse" && g.button !== 0)) {
        if (typeof g.currentTarget.setPointerCapture == "function")
          try {
            g.currentTarget.setPointerCapture(g.pointerId);
          } catch {
          }
        o.current = { x: g.clientX, y: g.clientY }, l.current = !1, s(!0), a && (d.current = setTimeout(() => {
          l.current = !0, a();
        }, rn));
      }
    },
    [r, a]
  ), h = Q(
    (g) => {
      if (!i || o.current === null) return;
      const k = g.clientX - o.current.x, x = g.clientY - o.current.y;
      Math.hypot(k, x) > sn && f();
    },
    [i, f]
  ), b = Q(
    (g) => {
      if (!i) return;
      const k = l.current;
      f(), !k && !r && t?.();
    },
    [i, r, t, f]
  );
  return {
    isPressed: i,
    pressProps: {
      onPointerDown: u,
      onPointerMove: h,
      onPointerUp: b,
      onPointerCancel: f
    }
  };
}
const on = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : At(window.visualViewport);
function At(e) {
  const t = e.height, a = e.offsetTop, r = Math.max(0, window.innerHeight - t - a);
  return { height: t, offsetTop: a, scale: e.scale, keyboardHeight: r };
}
function dn() {
  const [e, t] = A(on);
  return q(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => t(At(a));
    return r(), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), e;
}
function St(e) {
  const [t, a] = A(!1);
  return q(() => {
    if (!e) return;
    const r = window.setTimeout(() => a(!0), de.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [e]), e && t;
}
function ln(e) {
  return 1 - Math.pow(1 - e, 3);
}
function cn() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ki(e, t, a) {
  const [r, i] = A(() => a ? e : t), s = F(0), o = cn();
  return q(() => {
    if (o || !a || e === t) {
      const u = requestAnimationFrame(() => i(t));
      return () => cancelAnimationFrame(u);
    }
    const l = performance.now(), c = de.motion.count.ms, f = (u) => {
      const h = Math.min(1, (u - l) / c);
      i(e + (t - e) * ln(h)), h < 1 && (s.current = requestAnimationFrame(f));
    };
    return s.current = requestAnimationFrame(f), () => cancelAnimationFrame(s.current);
  }, [a, e, t, o]), q(() => () => cancelAnimationFrame(s.current), []), a && !o && e !== t && r !== t ? r : t;
}
const Ke = kt({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function mn(e, t) {
  switch (t.type) {
    case "register":
      return e.includes(t.id) ? e : [...e, t.id];
    case "unregister":
      return e.includes(t.id) ? e.filter((a) => a !== t.id) : e;
    default:
      return e;
  }
}
function Qi({ children: e }) {
  const [t, a] = Yt(mn, []), r = Q((o) => a({ type: "register", id: o }), []), i = Q((o) => a({ type: "unregister", id: o }), []), s = ge(
    () => ({ sheetIds: t, registerSheet: r, unregisterSheet: i }),
    [t, r, i]
  );
  return /* @__PURE__ */ n(Ke.Provider, { value: s, children: e });
}
function Xi() {
  const { sheetIds: e, registerSheet: t, unregisterSheet: a } = We(Ke), r = Ze();
  Ge(() => (t(r), () => a(r)), [r, t, a]);
  const i = e.indexOf(r) + 1 || e.length + 1, s = Math.min(i, 2), o = i === e.length;
  return {
    level: s,
    overLimit: i > 2,
    sheetZ: s === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: s === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: o
  };
}
function Ji() {
  const { sheetIds: e } = We(Ke);
  return e.length;
}
const un = /* @__PURE__ */ p("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ n("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ n("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ n("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ n("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ n("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ n("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ n("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ n("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function hn({ size: e = 28, className: t, ...a }) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", t].filter(Boolean).join(" "),
      ...a,
      children: un
    }
  );
}
const pn = {
  regular: /* @__PURE__ */ n("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ n("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
};
function es({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: pn[t]
    }
  );
}
const fn = {
  regular: /* @__PURE__ */ n("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ n("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
};
function ts({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: fn[t]
    }
  );
}
const bn = {
  regular: /* @__PURE__ */ n("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ n("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function ns({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: bn[t]
    }
  );
}
const gn = {
  regular: /* @__PURE__ */ n("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ n("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function as({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: gn[t]
    }
  );
}
const kn = {
  regular: /* @__PURE__ */ n("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ n("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
};
function rs({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: kn[t]
    }
  );
}
const xn = {
  regular: /* @__PURE__ */ n("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function vn({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: xn[t]
    }
  );
}
const yn = {
  regular: /* @__PURE__ */ n("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function Nn({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: yn[t]
    }
  );
}
const wn = {
  regular: /* @__PURE__ */ n("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function An({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: wn[t]
    }
  );
}
const Sn = {
  regular: /* @__PURE__ */ n("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function Pn({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Sn[t]
    }
  );
}
const Bn = {
  bold: /* @__PURE__ */ n("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function Qe({
  size: e = 16,
  weight: t = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Bn[t]
    }
  );
}
const Hn = {
  bold: /* @__PURE__ */ n("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" })
};
function Xe({
  size: e = 16,
  weight: t = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Hn[t]
    }
  );
}
const Mn = {
  regular: /* @__PURE__ */ n("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Tn({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Mn[t]
    }
  );
}
const Cn = {
  bold: /* @__PURE__ */ n("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function fe({
  size: e = 16,
  weight: t = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Cn[t]
    }
  );
}
const jn = {
  regular: /* @__PURE__ */ n("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function Zn({
  size: e = 20,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: jn[t]
    }
  );
}
const $n = {
  fill: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Ne({
  size: e = 20,
  weight: t = "fill",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: $n[t]
    }
  );
}
const Vn = {
  bold: /* @__PURE__ */ n("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Ye({
  size: e = 16,
  weight: t = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Vn[t]
    }
  );
}
const In = {
  bold: /* @__PURE__ */ n("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function is({
  size: e = 14,
  weight: t = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: In[t]
    }
  );
}
const Fn = {
  bold: /* @__PURE__ */ n("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function ss({
  size: e = 14,
  weight: t = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Fn[t]
    }
  );
}
const Ln = {
  bold: /* @__PURE__ */ n("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Pt({
  size: e = 14,
  weight: t = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ln[t]
    }
  );
}
const Dn = {
  bold: /* @__PURE__ */ n("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function En({
  size: e = 14,
  weight: t = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Dn[t]
    }
  );
}
const Rn = {
  bold: /* @__PURE__ */ n("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Je({
  size: e = 14,
  weight: t = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Rn[t]
    }
  );
}
const On = {
  bold: /* @__PURE__ */ n("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function zn({
  size: e = 14,
  weight: t = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: On[t]
    }
  );
}
const _n = {
  bold: /* @__PURE__ */ n("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function Gn({
  size: e = 14,
  weight: t = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: _n[t]
    }
  );
}
const Yn = {
  regular: /* @__PURE__ */ n("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function Bt({
  size: e = 20,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Yn[t]
    }
  );
}
const qn = {
  regular: /* @__PURE__ */ n("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function Ht({
  size: e = 20,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: qn[t]
    }
  );
}
const Un = {
  regular: /* @__PURE__ */ n("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function Mt({
  size: e = 20,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Un[t]
    }
  );
}
const Wn = {
  regular: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function Kn({
  size: e = 20,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Wn[t]
    }
  );
}
const Qn = {
  regular: /* @__PURE__ */ n("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function Xn({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Qn[t]
    }
  );
}
const Jn = {
  fill: /* @__PURE__ */ n("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function ea({
  size: e = 14,
  weight: t = "fill",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Jn[t]
    }
  );
}
const ta = {
  fill: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function na({
  size: e = 14,
  weight: t = "fill",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ta[t]
    }
  );
}
const aa = {
  regular: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function ra({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: aa[t]
    }
  );
}
const ia = {
  regular: /* @__PURE__ */ n("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function os({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ia[t]
    }
  );
}
const sa = {
  regular: /* @__PURE__ */ n("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function ds({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: sa[t]
    }
  );
}
const oa = {
  regular: /* @__PURE__ */ n("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function ls({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: oa[t]
    }
  );
}
const da = {
  regular: /* @__PURE__ */ n("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function cs({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: da[t]
    }
  );
}
const la = {
  regular: /* @__PURE__ */ n("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function ms({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: la[t]
    }
  );
}
const ca = {
  regular: /* @__PURE__ */ n("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function us({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ca[t]
    }
  );
}
const ma = {
  regular: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function hs({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ma[t]
    }
  );
}
const ua = {
  regular: /* @__PURE__ */ n("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function ps({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ua[t]
    }
  );
}
const ha = {
  regular: /* @__PURE__ */ n("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function fs({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ha[t]
    }
  );
}
const pa = {
  regular: /* @__PURE__ */ n("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function bs({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: pa[t]
    }
  );
}
const fa = {
  regular: /* @__PURE__ */ n("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function gs({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: fa[t]
    }
  );
}
const ba = {
  regular: /* @__PURE__ */ n("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" })
};
function ks({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ba[t]
    }
  );
}
const ga = {
  regular: /* @__PURE__ */ n("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
};
function ka({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ga[t]
    }
  );
}
const xa = {
  regular: /* @__PURE__ */ n("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" })
};
function He({
  size: e = 20,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: xa[t]
    }
  );
}
const va = {
  regular: /* @__PURE__ */ n("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function ya({
  size: e = 20,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: va[t]
    }
  );
}
const Na = {
  regular: /* @__PURE__ */ n("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Tt({
  size: e = 20,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Na[t]
    }
  );
}
const wa = {
  regular: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function Aa({
  size: e = 20,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: wa[t]
    }
  );
}
const Sa = {
  regular: /* @__PURE__ */ n("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function Pa({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Sa[t]
    }
  );
}
const Ba = {
  regular: /* @__PURE__ */ n("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function Ha({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ba[t]
    }
  );
}
const Ma = {
  regular: /* @__PURE__ */ n("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function Ta({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ma[t]
    }
  );
}
const Ca = {
  regular: /* @__PURE__ */ n("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function ja({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ca[t]
    }
  );
}
const Za = {
  regular: /* @__PURE__ */ n("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function xs({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Za[t]
    }
  );
}
const $a = {
  regular: /* @__PURE__ */ n("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function vs({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: $a[t]
    }
  );
}
const Va = {
  regular: /* @__PURE__ */ n("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function ys({
  size: e = 20,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Va[t]
    }
  );
}
const Ia = {
  regular: /* @__PURE__ */ n("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function Ns({
  size: e = 20,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ia[t]
    }
  );
}
const Fa = {
  regular: /* @__PURE__ */ n("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function ws({
  size: e = 20,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Fa[t]
    }
  );
}
const La = {
  regular: /* @__PURE__ */ n("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
};
function As({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: La[t]
    }
  );
}
const Da = {
  regular: /* @__PURE__ */ n("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function Ss({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Da[t]
    }
  );
}
const Ea = {
  regular: /* @__PURE__ */ n("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
};
function Ps({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ea[t]
    }
  );
}
const Ra = {
  regular: /* @__PURE__ */ n("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Bs({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ra[t]
    }
  );
}
const Oa = {
  regular: /* @__PURE__ */ n("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Hs({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Oa[t]
    }
  );
}
const za = {
  regular: /* @__PURE__ */ n("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function Ms({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: za[t]
    }
  );
}
const _a = {
  regular: /* @__PURE__ */ n("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function Ga({
  size: e = 20,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: _a[t]
    }
  );
}
const Ya = {
  regular: /* @__PURE__ */ n("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function Ts({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ya[t]
    }
  );
}
const qa = {
  regular: /* @__PURE__ */ n("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function Cs({
  size: e = 24,
  weight: t = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: qa[t]
    }
  );
}
const Ua = {
  bold: /* @__PURE__ */ n("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function js({
  size: e = 14,
  weight: t = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ua[t]
    }
  );
}
const Zs = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send"];
function we({
  value: e,
  flow: t,
  debt: a,
  size: r = "md",
  state: i = "idle",
  disabled: s = !1,
  className: o,
  id: d,
  style: l,
  ref: c,
  ...f
}) {
  const { hidden: u } = le(), h = u && e !== null && e !== void 0, b = xe(e, { flow: t, debt: a, hidden: h, texts: U() }), g = ["mds-money", `mds-money--${r}`, r === "lg" ? "mds-number-lg" : "", s ? "mds-money--disabled" : "", o].filter(Boolean).join(" ");
  return i === "loading" ? /* @__PURE__ */ n("span", { ref: c, id: d, style: l, className: g, "aria-busy": "true", ...f, children: /* @__PURE__ */ n("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) }) : /* @__PURE__ */ p("span", { ref: c, id: d, style: l, className: g, ...f, children: [
    /* @__PURE__ */ p("span", { className: "mds-money-visual", "aria-hidden": "true", children: [
      b.debtWord ? /* @__PURE__ */ n("span", { className: "mds-money-debt", children: b.debtWord }) : null,
      b.missing ? /* @__PURE__ */ n("span", { className: "mds-money-missing", children: U().missingGlyph }) : /* @__PURE__ */ p(ne, { children: [
        /* @__PURE__ */ n("bdi", { className: "mds-money-value", dir: "ltr", children: b.hidden ? U().hiddenGlyph : /* @__PURE__ */ p(ne, { children: [
          /* @__PURE__ */ p("span", { className: "mds-money-integer", children: [
            b.sign,
            b.int
          ] }),
          b.frac ? /* @__PURE__ */ n("span", { className: "mds-money-fraction", children: b.frac }) : null
        ] }) }),
        /* @__PURE__ */ n("span", { className: "mds-money-unit", children: b.unit })
      ] })
    ] }, h ? "hidden" : "shown"),
    /* @__PURE__ */ n("span", { className: "mds-visually-hidden", children: b.aria })
  ] });
}
const $s = [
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
function Wa({
  onChange: e,
  disabled: t = !1,
  density: a = "regular",
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const { hidden: l, visible: c } = le(), f = l ? An : Nn, u = m(l ? "button.showAmounts" : "button.hideAmounts"), h = [
    "mds-amount-visibility-toggle",
    a === "large" ? "mds-amount-visibility-toggle--large" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "button",
    {
      ref: o,
      id: i,
      style: s,
      ...d,
      type: "button",
      className: h,
      "aria-label": u,
      disabled: t,
      onClick: () => e?.(!c),
      children: /* @__PURE__ */ n(f, { size: 24 })
    }
  );
}
const Vs = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function Is({
  label: e,
  caption: t,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: c,
  "aria-label": f,
  ...u
}) {
  const h = [
    // .mds-control-row (base.css): the shared row-plain anatomy; the box
    // aligns to the FIRST text line, so the alignment overrides to start.
    "mds-control-row",
    "mds-checkbox",
    a ? "mds-checkbox--selected" : "",
    i ? "mds-checkbox--disabled" : "",
    s === "error" ? "mds-checkbox--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("label", { ref: c, id: d, style: l, className: h, ...u, children: [
    /* @__PURE__ */ n(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: i,
        onChange: (b) => r?.(b.target.checked),
        "aria-label": f,
        "aria-invalid": s === "error" || void 0
      }
    ),
    /* @__PURE__ */ n("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ n(fe, { size: 14 }) }),
    /* @__PURE__ */ p("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ n("span", { className: "mds-checkbox-label mds-type-body", children: e }),
      t ? /* @__PURE__ */ n("span", { className: "mds-checkbox-caption mds-type-caption", children: t }) : null
    ] }),
    s === "error" ? /* @__PURE__ */ n("span", { className: "mds-checkbox-error mds-type-caption", children: m("checkbox.tickThis") }) : null
  ] });
}
const Fs = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function Ls({
  label: e,
  items: t,
  value: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: c,
  ...f
}) {
  const u = Ze(), h = [
    "mds-radio",
    i ? "mds-radio--disabled" : "",
    s === "error" ? "mds-radio--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("div", { ref: c, id: d, style: l, className: h, ...f, children: [
    /* @__PURE__ */ n("span", { className: "mds-radio-label mds-type-label", children: e }),
    /* @__PURE__ */ n("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": e, children: t.map((b) => {
      const g = b.value === a;
      return /* @__PURE__ */ p("label", { className: "mds-control-row mds-radio-row", children: [
        /* @__PURE__ */ n(
          "input",
          {
            type: "radio",
            className: "mds-radio-input mds-sr-input",
            name: u,
            checked: g,
            disabled: i || b.disabled,
            onChange: () => r?.(b.value)
          }
        ),
        /* @__PURE__ */ n("span", { className: "mds-radio-circle", "aria-hidden": "true", children: /* @__PURE__ */ n("span", { className: "mds-radio-dot" }) }),
        /* @__PURE__ */ p("span", { className: "mds-radio-text mds-control-text", children: [
          /* @__PURE__ */ n("span", { className: "mds-radio-row-label mds-type-body", children: b.label }),
          b.caption ? /* @__PURE__ */ n("span", { className: "mds-radio-caption mds-type-caption", children: b.caption }) : null
        ] })
      ] }, b.value);
    }) }),
    s === "error" ? /* @__PURE__ */ n("span", { className: "mds-radio-error mds-type-caption", children: m("radio.choose").replace("{label}", e) }) : null
  ] });
}
const Ds = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function Es({
  label: e,
  caption: t,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const f = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    i ? "mds-toggle--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("label", { ref: l, id: o, style: d, className: f, ...c, children: [
    /* @__PURE__ */ n(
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
    /* @__PURE__ */ p("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ n("span", { className: "mds-toggle-label mds-type-body", children: e }),
      t ? /* @__PURE__ */ n("span", { className: "mds-toggle-caption mds-type-caption", children: t }) : null
    ] }),
    /* @__PURE__ */ n("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ n("span", { className: "mds-toggle-track", children: /* @__PURE__ */ n("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ n(fe, { size: 14 }) }) }) })
  ] });
}
const Rs = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function Ct({
  label: e,
  placeholder: t,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const f = a.length > 0, u = [
    "mds-search-field",
    i ? "mds-search-field--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("div", { ref: l, id: o, style: d, className: u, ...c, children: [
    /* @__PURE__ */ n(Zn, { size: 20 }),
    /* @__PURE__ */ n(
      "input",
      {
        type: "search",
        className: "mds-search-field-input",
        role: "searchbox",
        "aria-label": e,
        placeholder: t,
        value: a,
        disabled: i,
        enterKeyHint: "search",
        onChange: (h) => r?.(h.target.value)
      }
    ),
    f ? /* @__PURE__ */ n(
      Ka,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function Ka({ onClear: e }) {
  const { isPressed: t, pressProps: a } = M({ onPress: e });
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      className: ["mds-search-field-clear", t ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": m("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ n(Ne, { size: 20 })
    }
  );
}
const Os = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function Qa({
  label: e,
  caption: t,
  value: a = "",
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: o = !1,
  optional: d = !1,
  className: l,
  id: c,
  style: f,
  ref: u,
  ...h
}) {
  const b = Ze(), g = ge(() => `${b}-error`, [b]), k = [
    "mds-field",
    "mds-text-area",
    s === "error" ? "mds-text-area--error" : "",
    o ? "mds-text-area--disabled mds-field--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("div", { id: c, style: f, className: k, ...h, children: [
    /* @__PURE__ */ p("label", { className: "mds-text-area-label mds-type-label", htmlFor: c ?? b, children: [
      e,
      d ? /* @__PURE__ */ n("span", { className: "mds-text-area-optional mds-type-caption", children: m("field.optional") }) : null
    ] }),
    /* @__PURE__ */ n(
      "textarea",
      {
        ref: u,
        id: c ?? b,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: o,
        placeholder: i,
        "aria-multiline": "true",
        "aria-invalid": s === "error" || void 0,
        "aria-describedby": s === "error" ? g : void 0,
        enterKeyHint: "enter",
        onChange: (x) => r?.(x.target.value),
        onInput: (x) => {
          const v = x.currentTarget;
          v.style.height = "auto", v.style.height = `${v.scrollHeight}px`;
        }
      }
    ),
    s === "error" ? /* @__PURE__ */ p("span", { id: g, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ n(Ye, { size: 16 }),
      /* @__PURE__ */ n("span", { children: t })
    ] }) : t ? /* @__PURE__ */ n("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ n("span", { children: t }) }) : null
  ] });
}
const zs = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
], rt = 1632, Xa = 1641, Ja = 1643;
function er(e) {
  let t = "", a = !1;
  for (const i of e) {
    const s = i.codePointAt(0);
    if (s >= rt && s <= Xa) {
      const o = String(s - rt);
      t = r(t, o);
      continue;
    }
    if (i >= "0" && i <= "9") {
      t = r(t, i);
      continue;
    }
    if ((s === Ja || i === "." || i === ",") && !a) {
      t === "" && (t = "0"), t += ".", a = !0;
      continue;
    }
  }
  return t;
  function r(i, s) {
    return i.includes(".") && i.length - i.indexOf(".") - 1 >= 3 || i === "0" && s === "0" ? i : i === "0" ? s : i + s;
  }
}
function tr({
  label: e,
  caption: t,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  draft: o = !1,
  className: d,
  id: l,
  style: c,
  ref: f,
  useSystemKeyboard: u = !0,
  ...h
}) {
  const [b, g] = A(!1), k = [
    "mds-amount-field",
    i ? "mds-amount-field--disabled" : "",
    s === "error" ? "mds-amount-field--error" : "",
    o ? "mds-amount-field--draft" : "",
    d
  ].filter(Boolean).join(" "), x = b || a === "" ? a : xe(a, { texts: U() }).int + (a.includes(".") ? xe(a, { texts: U() }).frac : "");
  return /* @__PURE__ */ p("div", { id: l, style: c, className: k, ...h, children: [
    /* @__PURE__ */ n("span", { className: "mds-amount-field-label mds-type-label", children: e }),
    /* @__PURE__ */ p("div", { className: "mds-amount-field-box", children: [
      /* @__PURE__ */ n(
        "input",
        {
          ref: f,
          className: [
            "mds-amount-field-input",
            // ADDENDUM 2.1: past 13 characters the type drops in ONE step to
            // number-lg — the shared .mds-number-lg class (base.css), exactly
            // the Money/HeroSurface drop (23.20).
            x.length > 13 ? "mds-number-lg" : ""
          ].filter(Boolean).join(" "),
          inputMode: u ? "decimal" : "none",
          enterKeyHint: "next",
          value: x,
          disabled: i,
          "aria-label": e,
          "aria-invalid": s === "error" || void 0,
          onFocus: () => g(!0),
          onBlur: () => g(!1),
          "data-long": x.length > 13 ? "true" : void 0,
          onChange: (v) => r?.(er(v.target.value))
        }
      ),
      /* @__PURE__ */ n("span", { className: "mds-amount-field-unit", children: U().unit })
    ] }),
    s === "error" && t ? /* @__PURE__ */ n("span", { className: "mds-amount-field-help", children: t }) : t ? /* @__PURE__ */ n("span", { className: "mds-amount-field-help", children: t }) : null
  ] });
}
const _s = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], X = {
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
function J({ value: e, label: t, style: a, disabled: r, onPress: i }) {
  const { isPressed: s, pressProps: o } = M({ onPress: i, disabled: r }), d = [
    "mds-keypad-key",
    "mds-keypad-key--glyph",
    s ? "mds-keypad-key--pressed" : "",
    r ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      className: d,
      style: a,
      "aria-label": m(t),
      "aria-disabled": r || void 0,
      disabled: r,
      ...o,
      children: /* @__PURE__ */ n("span", { className: "mds-keypad-key-label mds-number-lg", children: e })
    }
  );
}
function nr({ style: e, disabled: t, onPress: a, onLongPress: r }) {
  const { isPressed: i, pressProps: s } = M({ onPress: a, onLongPress: r, disabled: t }), o = [
    "mds-keypad-key",
    "mds-keypad-key--backspace",
    i ? "mds-keypad-key--pressed" : "",
    t ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      className: o,
      style: e,
      "aria-label": m("keypad.srBackspace"),
      "aria-disabled": t || void 0,
      disabled: t,
      ...s,
      children: /* @__PURE__ */ n(ka, { size: 24 })
    }
  );
}
function Gs({
  value: e = "",
  onChange: t,
  onLongPress: a,
  disabled: r = !1,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = e.includes("."), f = c ? (e.split(".")[1] ?? "").length : 0, u = c && f >= 3, h = ["mds-keypad", r ? "mds-keypad--disabled" : "", i].filter(Boolean).join(" "), b = (g) => r || g === "." && c || g !== "." && u;
  return /* @__PURE__ */ p(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: h,
      dir: "ltr",
      role: "group",
      "aria-label": m("keypad.srGroup"),
      "data-value": e,
      ...l,
      children: [
        /* @__PURE__ */ n(J, { value: "1", label: X[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: b("1"), onPress: () => t?.("1") }),
        /* @__PURE__ */ n(J, { value: "2", label: X[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: b("2"), onPress: () => t?.("2") }),
        /* @__PURE__ */ n(J, { value: "3", label: X[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: b("3"), onPress: () => t?.("3") }),
        /* @__PURE__ */ n(
          nr,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => t?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ n(J, { value: "4", label: X[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: b("4"), onPress: () => t?.("4") }),
        /* @__PURE__ */ n(J, { value: "5", label: X[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: b("5"), onPress: () => t?.("5") }),
        /* @__PURE__ */ n(J, { value: "6", label: X[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: b("6"), onPress: () => t?.("6") }),
        /* @__PURE__ */ n(J, { value: "7", label: X[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: b("7"), onPress: () => t?.("7") }),
        /* @__PURE__ */ n(J, { value: "8", label: X[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: b("8"), onPress: () => t?.("8") }),
        /* @__PURE__ */ n(J, { value: "9", label: X[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: b("9"), onPress: () => t?.("9") }),
        /* @__PURE__ */ n(J, { value: ".", label: X["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: b("."), onPress: () => t?.(".") }),
        /* @__PURE__ */ n(J, { value: "0", label: X[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: b("0"), onPress: () => t?.("0") }),
        /* @__PURE__ */ n(J, { value: "000", label: X["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: b("000"), onPress: () => t?.("000") })
      ]
    }
  );
}
const Ys = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], ce = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function qs({
  value: e,
  onChange: t,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = [
    "mds-movement-type",
    r === "error" ? "mds-movement-type--error" : "",
    i
  ].filter(Boolean).join(" "), f = (u, h) => {
    const b = u === void 0 ? -1 : ce.findIndex((g) => g.value === u);
    return ce[(b + h + ce.length) % ce.length] ?? ce[0];
  };
  return /* @__PURE__ */ p(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: c,
      role: "radiogroup",
      "aria-label": m("movementType.srGroup"),
      "data-value": e ?? "",
      ...l,
      children: [
        /* @__PURE__ */ n("div", { className: "mds-segmented", children: ce.map((u) => /* @__PURE__ */ n(
          ar,
          {
            segment: u,
            selected: u.value === e,
            disabled: a,
            onChange: t,
            walk: f
          },
          u.value
        )) }),
        r === "error" ? /* @__PURE__ */ n("span", { className: "mds-movement-type-error mds-type-caption", children: m("movementType.choose") }) : null
      ]
    }
  );
}
function ar({
  segment: e,
  selected: t,
  disabled: a,
  onChange: r,
  walk: i
}) {
  const { isPressed: s, pressProps: o } = M({ onPress: () => r?.(e.value), disabled: a }), d = [
    "mds-segmented-segment",
    t ? "mds-segmented-segment--selected" : "",
    s ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": t,
      "aria-label": m(e.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (l) => {
        const c = l.key === "ArrowLeft" || l.key === "ArrowDown" ? 1 : l.key === "ArrowRight" || l.key === "ArrowUp" ? -1 : 0;
        if (c === 0) return;
        l.preventDefault();
        const f = i(e.value, c);
        r?.(f.value);
        const u = l.currentTarget.parentElement;
        (u ? Array.from(u.querySelectorAll('[role="radio"]')) : [])[ce.findIndex((b) => b.value === f.value)]?.focus();
      },
      ...o,
      children: /* @__PURE__ */ n("span", { className: "mds-segmented-segment-label", children: m(e.word) })
    }
  );
}
const Us = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
], rr = ye("motion.response-max-ms");
function ir({
  label: e,
  value: t,
  onChange: a,
  min: r = 0,
  max: i,
  step: s = 1,
  disabled: o = !1,
  className: d,
  id: l,
  style: c,
  ref: f,
  ...u
}) {
  const h = t ?? r, b = o || h <= r, g = o || i !== void 0 && h >= i, [k, x] = A(null), v = k ?? String(h), y = F(null), N = F(() => {
  }), B = F(t), S = Q(() => {
    y.current !== null && (clearInterval(y.current), y.current = null);
  }, []), w = Q(
    ($) => {
      x(null);
      const C = (B.current ?? r) + $ * s;
      C < r || i !== void 0 && C > i || a?.(C);
    },
    [r, i, s, a]
  );
  q(() => {
    N.current = w, B.current = t;
  });
  const j = Q(($) => {
    S(), N.current($), y.current = setInterval(() => N.current($), rr);
  }, [S]);
  q(() => S, [S]);
  const T = ["mds-quantity-stepper", o ? "mds-quantity-stepper--disabled" : "", d].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "div",
    {
      ref: f,
      id: l,
      style: c,
      className: T,
      dir: "ltr",
      role: "group",
      "aria-label": e,
      "data-value": h,
      ...u,
      children: [
        /* @__PURE__ */ n(
          it,
          {
            icon: /* @__PURE__ */ n(ya, { size: 20 }),
            name: m("quantity.decrease"),
            disabled: b,
            step: () => w(-1),
            startRepeat: () => j(-1),
            stopRepeat: S
          }
        ),
        /* @__PURE__ */ n(
          "input",
          {
            type: "text",
            className: "mds-quantity-stepper-input mds-type-amount-row",
            inputMode: "numeric",
            "aria-label": e,
            value: v,
            disabled: o,
            onFocus: () => x(String(h)),
            onChange: ($) => {
              const C = $.currentTarget.value;
              x(C);
              const P = Number.parseInt(C, 10);
              Number.isFinite(P) && P >= r && (i === void 0 || P <= i) && a?.(P);
            },
            onBlur: () => {
              const $ = Number.parseInt(k ?? "", 10), C = Number.isFinite($) ? Math.min(Math.max($, r), i ?? Number.MAX_SAFE_INTEGER) : h, P = Math.round(C / s) * s, Z = Math.min(Math.max(P, r), i ?? Number.MAX_SAFE_INTEGER);
              Z !== h && a?.(Z), x(null);
            }
          }
        ),
        /* @__PURE__ */ n(
          it,
          {
            icon: /* @__PURE__ */ n(He, { size: 20 }),
            name: m("quantity.increase"),
            disabled: g,
            step: () => w(1),
            startRepeat: () => j(1),
            stopRepeat: S
          }
        )
      ]
    }
  );
}
function it({
  icon: e,
  name: t,
  disabled: a,
  step: r,
  startRepeat: i,
  stopRepeat: s
}) {
  const { isPressed: o, pressProps: d } = M({
    onPress: r,
    onLongPress: i,
    disabled: a
  }), l = [
    "mds-quantity-stepper-button",
    o ? "mds-quantity-stepper-button--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      className: l,
      "aria-label": t,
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
const Ws = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], sr = {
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
function re(e) {
  if (!e) return;
  const t = e.split("/");
  if (t.length !== 3) return;
  const a = Number.parseInt(t[0], 10), r = Number.parseInt(t[1], 10), i = Number.parseInt(t[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)) && !(r < 1 || r > 12 || a < 1 || a > et(i, r)))
    return { year: i, month: r, day: a };
}
function et(e, t) {
  return new Date(Date.UTC(e, t, 0)).getUTCDate();
}
function _(e) {
  return `${ve(e.day)}/${ve(e.month)}/${e.year}`;
}
function Y(e) {
  return Math.floor(Date.UTC(e.year, e.month - 1, e.day) / 864e5);
}
function me(e) {
  const t = new Date(e * 864e5);
  return { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() };
}
function ee(e) {
  const t = re(e);
  return t ? t.year * 1e4 + t.month * 100 + t.day : Number.NaN;
}
function ve(e) {
  return e < 10 ? `0${e}` : String(e);
}
function or(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function jt(e, t) {
  const a = (or(e) - t + 7) % 7;
  return me(Y(e) - a);
}
function Zt(e) {
  return { year: e.year, month: e.month, day: 1 };
}
function dr(e) {
  return { year: e.year, month: e.month, day: et(e.year, e.month) };
}
function Ve(e, t) {
  const a = re(e.start);
  if (!a) return e;
  if (e.size === "week")
    return { ...e, start: _(jt(a, t)) };
  if (e.size === "month")
    return { ...e, start: _(Zt(a)) };
  if (e.size === "custom") {
    const r = re(e.end ?? e.start) ?? a, [i, s] = Y(a) <= Y(r) ? [a, r] : [r, a];
    return { size: "custom", start: _(i), end: _(s) };
  }
  return { ...e, start: _(a) };
}
function Me(e) {
  const t = re(e.start);
  return t ? e.size === "day" ? t : e.size === "week" ? me(Y(t) + 6) : e.size === "month" ? dr(t) : re(e.end ?? e.start) ?? t : Ae();
}
function st(e, t, a) {
  const r = Ve(e, t), i = re(r.start);
  if (!i) return r;
  if (r.size === "month") {
    const s = i.month + a, o = s < 1 ? { year: i.year - 1, month: 12, day: 1 } : s > 12 ? { year: i.year + 1, month: 1, day: 1 } : { year: i.year, month: s, day: 1 };
    return { size: "month", start: _(o) };
  }
  if (r.size === "week")
    return { size: "week", start: _(me(Y(i) + a * 7)) };
  if (r.size === "custom") {
    const s = Y(Me(r)) - Y(i) + 1, o = a * s;
    return {
      size: "custom",
      start: _(me(Y(i) + o)),
      end: _(me(Y(Me(r)) + o))
    };
  }
  return { size: "day", start: _(me(Y(i) + a)) };
}
function lr(e, t, a) {
  return e === "month" ? { size: "month", start: _(Zt(a)) } : e === "week" ? { size: "week", start: _(jt(a, t)) } : { size: "day", start: _(a) };
}
function cr(e, t) {
  return ee(e.start) === ee(t.start) && e.size === t.size;
}
function Ae() {
  const e = /* @__PURE__ */ new Date();
  return { year: e.getFullYear(), month: e.getMonth() + 1, day: e.getDate() };
}
function Te(e) {
  return m(sr[e]);
}
function Ce(e) {
  return `${e.day} ${Te(e.month)}`;
}
function $t(e, t, a = Ae()) {
  const r = Ve(e, t), i = re(r.start);
  if (!i) return { text: "", spoken: "" };
  const s = Me(r);
  return r.size === "month" ? {
    text: `${ve(i.month)}/${i.year}`,
    spoken: `${Te(i.month)} ${i.year}`
  } : r.size === "week" ? {
    text: `${ot(i)} – ${ot(s)}`,
    spoken: `${Ce(i)} ${m("period.spokenTo")} ${dt(s, i)}`
  } : r.size === "custom" ? {
    text: `${_(i)} – ${_(s)}`,
    spoken: `${Ce(i)} ${m("period.spokenTo")} ${dt(s, i)}`
  } : {
    text: Y(i) === Y(a) ? m("dateWord.today") : _(i),
    spoken: `${i.day} ${Te(i.month)} ${i.year}`
  };
}
function ot(e) {
  return `${ve(e.day)}/${ve(e.month)}`;
}
function dt(e, t) {
  return e.year !== t.year ? `${Ce(e)} ${e.year} ${t.year}` : e.month !== t.month ? `${Ce(e)} ${e.year}` : `${e.day} ${Te(e.month)} ${e.year}`;
}
function te({
  label: e,
  onPress: t,
  onLongPress: a,
  disabled: r = !1,
  density: i = "regular",
  className: s,
  id: o,
  style: d,
  ref: l,
  children: c,
  ...f
}) {
  const { isPressed: u, pressProps: h } = M({ onPress: t, onLongPress: a, disabled: r }), b = [
    "mds-icon-button",
    i === "large" ? "mds-icon-button--large" : "",
    u ? "mds-icon-button--pressed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "button",
    {
      ref: l,
      id: o,
      style: d,
      ...f,
      ...h,
      type: "button",
      className: b,
      "aria-label": e,
      disabled: r,
      children: c
    }
  );
}
const Ks = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
], qe = [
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
function mr({
  month: e,
  value: t,
  items: a,
  min: r,
  max: i,
  weekStart: s = 0,
  mode: o = "single",
  onChange: d,
  className: l,
  id: c,
  style: f,
  ref: u,
  ...h
}) {
  const b = Ae(), g = ge(() => {
    const w = e.split("/");
    if (w.length === 2) {
      const j = Number.parseInt(w[1], 10), T = Number.parseInt(w[0], 10);
      if (Number.isFinite(j) && Number.isFinite(T) && T >= 1 && T <= 12)
        return { year: j, month: T };
    }
    return { year: b.year, month: b.month };
  }, [e, b.year, b.month]), k = ge(
    () => hr(g.year, g.month, s),
    [g.year, g.month, s]
  ), x = o === "single" && typeof t == "string" ? t : void 0, v = o === "range" && t !== void 0 && typeof t != "string" ? t : void 0, y = k.flat().find((w) => w !== null)?.date, N = ["mds-month-grid", `mds-month-grid--${o}`, l].filter(Boolean).join(" "), B = m("month.srGrid", { month: m(Vt[g.month]), year: g.year }), S = (w) => {
    if (o === "single") {
      d?.(w.date);
      return;
    }
    if (o === "range") {
      if (v === void 0 || v.start === void 0 || v.end !== void 0) {
        d?.({ start: w.date });
        return;
      }
      if (ee(w.date) <= ee(v.start)) {
        d?.({ start: w.date });
        return;
      }
      d?.({ start: v.start, end: w.date });
    }
  };
  return /* @__PURE__ */ p(
    "div",
    {
      ref: u,
      id: c,
      style: f,
      className: N,
      role: "grid",
      "aria-label": B,
      "data-month": `${String(g.month).padStart(2, "0")}/${g.year}`,
      onKeyDown: o === "view" ? void 0 : (w) => br(w),
      ...h,
      children: [
        /* @__PURE__ */ n("div", { className: "mds-month-days", role: "row", children: qe.map((w, j) => /* @__PURE__ */ n("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: m(qe[(j + s) % 7]) }, j)) }),
        k.map((w, j) => /* @__PURE__ */ n("div", { className: "mds-month-week", role: "row", children: w.map((T, $) => {
          if (!T)
            return /* @__PURE__ */ n("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, $);
          const C = T.date === y;
          return /* @__PURE__ */ n(
            ur,
            {
              day: T,
              selected: x === T.date,
              rangeStart: v?.start === T.date,
              rangeEnd: v?.end === T.date,
              inRange: v?.start !== void 0 && v?.end !== void 0 && ee(v.start) <= ee(T.date) && ee(T.date) <= ee(v.end),
              count: a?.[T.date] ?? 0,
              disabled: r !== void 0 && ee(T.date) < ee(r) || i !== void 0 && ee(T.date) > ee(i),
              focusable: C,
              mode: o,
              isToday: Y(T) === Y(b),
              onPick: S
            },
            T.date
          );
        }) }, j))
      ]
    }
  );
}
function ur({
  day: e,
  selected: t,
  rangeStart: a,
  rangeEnd: r,
  inRange: i,
  count: s,
  disabled: o,
  focusable: d,
  mode: l,
  isToday: c,
  onPick: f
}) {
  const u = l !== "view" && !o, { isPressed: h, pressProps: b } = M({
    onPress: () => f(e),
    disabled: !u
  }), g = pr(e, c, s), k = [
    "mds-month-cell-button",
    t || a || r ? "mds-month-cell-button--selected" : "",
    i ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    c ? "mds-month-cell-button--today" : "",
    h ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), x = /* @__PURE__ */ p("span", { className: s >= 1 ? "mds-month-dots" : "mds-month-dots mds-month-dots--empty", "aria-hidden": "true", children: [
    s >= 1 ? /* @__PURE__ */ n("span", { className: "mds-month-dot" }) : null,
    s >= 2 ? /* @__PURE__ */ n("span", { className: "mds-month-dot" }) : null,
    s >= 3 ? /* @__PURE__ */ n("span", { className: "mds-month-dot" }) : null
  ] }), v = /* @__PURE__ */ n("span", { className: "mds-month-mark", children: /* @__PURE__ */ n("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) });
  return /* @__PURE__ */ n("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": t || a || r || i ? !0 : void 0, children: l === "view" ? /* @__PURE__ */ p("span", { className: "mds-month-cell-static", "data-day": e.date, children: [
    v,
    x
  ] }) : /* @__PURE__ */ p(
    "button",
    {
      type: "button",
      className: k,
      "aria-label": g,
      disabled: o,
      tabIndex: d ? 0 : -1,
      "data-day": e.date,
      ...u ? b : {},
      children: [
        v,
        x
      ]
    }
  ) });
}
function hr(e, t, a) {
  const r = et(e, t), i = (new Date(Date.UTC(e, t - 1, 1)).getUTCDay() - a + 7) % 7, s = [];
  for (let d = 0; d < i; d += 1) s.push(null);
  for (let d = 1; d <= r; d += 1)
    s.push({ year: e, month: t, day: d, date: _({ year: e, month: t, day: d }) });
  for (; s.length % 7 !== 0; ) s.push(null);
  const o = [];
  for (let d = 0; d < s.length; d += 7) o.push(s.slice(d, d + 7));
  return o;
}
function pr(e, t, a) {
  let r = m("month.srCell", {
    day: e.day,
    month: m(Vt[e.month]),
    weekday: m(qe[fr(e)])
  });
  return t && (r = m("month.srCellToday", { name: r, today: m("dateWord.today") })), a > 0 && (r = m("month.srCellCount", { name: r, counted: Nt(a, yt.dayItems) })), r;
}
function fr(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function br(e) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  const t = document.activeElement;
  if (!t || !t.dataset.day) return;
  const a = gr(t.dataset.day);
  if (!a) return;
  e.preventDefault();
  const r = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : e.key === "ArrowUp" ? -7 : 7, i = _(me(Y(a) + r)), s = e.currentTarget.querySelector(`button[data-day="${i}"]`);
  s && !s.disabled && s.focus();
}
function gr(e) {
  const t = e.split("/");
  if (t.length !== 3) return;
  const a = Number.parseInt(t[0], 10), r = Number.parseInt(t[1], 10), i = Number.parseInt(t[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)))
    return { year: i, month: r, day: a };
}
const Qs = [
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
function ie({
  variant: e = "primary",
  mode: t = "surface",
  size: a = "md",
  loading: r = !1,
  leading: i,
  trailing: s,
  onPress: o,
  onLongPress: d,
  disabled: l = !1,
  className: c,
  id: f,
  style: u,
  ref: h,
  children: b,
  ...g
}) {
  const { isPressed: k, pressProps: x } = M({
    onPress: o,
    onLongPress: d,
    disabled: l || r
  }), v = St(r), y = [
    "mds-button",
    `mds-button--${e}`,
    `mds-button--${a}`,
    t === "canvas" ? "mds-button--on-canvas" : "",
    k ? "mds-button--pressed" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "button",
    {
      ref: h,
      id: f,
      style: u,
      ...g,
      ...x,
      type: "button",
      className: y,
      disabled: l,
      "aria-busy": r || void 0,
      children: [
        v ? /* @__PURE__ */ n("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : i ? /* @__PURE__ */ n("span", { className: "mds-button-icon", children: i }) : null,
        /* @__PURE__ */ n("span", { className: "mds-button-label", children: b }),
        s ? /* @__PURE__ */ n("span", { className: "mds-button-icon", children: s }) : null
      ]
    }
  );
}
const Xs = [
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
function Ie({
  label: e,
  onPress: t,
  loading: a = !1,
  disabled: r = !1,
  caption: i,
  onRetry: s,
  leading: o = !0,
  trailing: d,
  className: l,
  id: c,
  style: f,
  ref: u,
  ...h
}) {
  const b = dn(), g = b.keyboardHeight > 0 ? {
    bottom: `calc(${b.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, k = ["mds-action-bar", o ? "mds-action-bar--more" : "", l].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "div",
    {
      ref: u,
      id: c,
      style: { ...g, ...f },
      className: k,
      role: "group",
      "aria-label": e,
      ...h,
      children: [
        i ? /* @__PURE__ */ n(ie, { variant: "text", onPress: s, className: "mds-action-bar-secondary", children: i }) : null,
        /* @__PURE__ */ n(
          ie,
          {
            variant: "primary",
            onPress: t,
            loading: a,
            disabled: r,
            leading: d,
            className: "mds-action-bar-primary",
            children: e
          }
        )
      ]
    }
  );
}
const Js = [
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
  leading: e,
  value: t,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  return /* @__PURE__ */ n(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: ["mds-segmented", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      ...c,
      children: e.map((f) => /* @__PURE__ */ n(
        kr,
        {
          segment: f,
          selected: f.value === t,
          disabled: r || f.disabled === !0,
          onChange: a
        },
        f.value
      ))
    }
  );
}
function kr({
  segment: e,
  selected: t,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = M({ onPress: () => r(e.value), disabled: a }), o = [
    "mds-segmented-segment",
    t ? "mds-segmented-segment--selected" : "",
    i ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "button",
    {
      type: "button",
      className: o,
      "aria-pressed": t === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        e.leading ? /* @__PURE__ */ n("span", { className: "mds-segmented-segment-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ n("span", { className: "mds-segmented-segment-label", children: e.label })
      ]
    }
  );
}
const eo = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], Ee = /* @__PURE__ */ new Set();
function K({
  label: e,
  variant: t = "detail",
  children: a,
  header: r,
  headerActions: i,
  onDismiss: s,
  className: o,
  id: d,
  style: l,
  ref: c,
  ...f
}) {
  const u = F(null), [h, b] = A(0), [g, k] = A(!1), [x, v] = A(!1), y = F(0), N = F(0), B = F(0), S = F(null), w = F(s);
  q(() => {
    w.current = s;
  }, [s]);
  const j = Q(() => {
    S.current?.focus?.(), w.current();
  }, []), [T] = A(() => /* @__PURE__ */ Symbol("sheet")), [$] = A(() => (Ee.add(T), Ee.size >= 2 ? 2 : 1));
  q(
    () => () => {
      Ee.delete(T);
    },
    [T]
  );
  const C = () => {
    const I = u.current?.querySelector(".mds-sheet-panel");
    return I ? I.getBoundingClientRect().height * 0.3 : 0;
  }, P = Q(() => {
    if (x) return;
    S.current = document.activeElement ?? null, v(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (E) => setTimeout(() => E(performance.now()), 0))(() => {
      const E = u.current?.querySelector(".mds-sheet-panel");
      if (!E) {
        j();
        return;
      }
      const W = getComputedStyle(E).transitionDuration, he = W && W !== "0s" && W !== "";
      if (E.style.transform = "translateY(100%)", !he) {
        j();
        return;
      }
      const H = (R) => {
        R.propertyName === "transform" && (E.removeEventListener("transitionend", H), j());
      };
      E.addEventListener("transitionend", H);
    });
  }, [x, j]), Z = (I) => {
    if (!g) return;
    const E = performance.now(), W = E - B.current;
    W > 0 && (y.current = (I.clientY - N.current) / W), N.current = I.clientY, B.current = E, b(Math.max(0, I.clientY - V.current));
  }, V = F(0), D = (I) => {
    const E = I.target, W = u.current?.querySelector(".mds-sheet-body");
    if (!(W?.contains(E) && W && W.scrollTop > 0)) {
      if (x) {
        const H = u.current?.querySelector(".mds-sheet-panel");
        H && (H.style.transform = h ? `translateY(${h}px)` : ""), v(!1);
      }
      y.current = 0, N.current = I.clientY, B.current = performance.now(), k(!0), I.currentTarget.setPointerCapture?.(I.pointerId);
    }
  }, O = () => {
    if (!g) return;
    k(!1);
    const I = h > C(), E = y.current > 0.6;
    I || E ? P() : b(0);
  };
  q(() => {
    const I = (E) => {
      E.key === "Escape" && P();
    };
    return window.addEventListener("keydown", I), () => window.removeEventListener("keydown", I);
  }, [P]);
  const G = [
    "mds-sheet",
    t === "form" ? "mds-sheet--form" : "",
    $ === 2 ? "mds-sheet--stacked" : "",
    g ? "mds-sheet--dragging" : "",
    x ? "mds-sheet--closing" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "div",
    {
      ref: (I) => {
        u.current = I, typeof c == "function" ? c(I) : c && (c.current = I);
      },
      id: d,
      style: l,
      className: G,
      "data-ds-sheet-level": String($),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": e,
      ...f,
      children: [
        /* @__PURE__ */ n(
          "div",
          {
            className: "mds-sheet-scrim",
            onClick: () => P(),
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ p(
          "div",
          {
            className: "mds-sheet-panel",
            style: h ? { transform: `translateY(${h}px)` } : void 0,
            children: [
              /* @__PURE__ */ p(
                "div",
                {
                  className: "mds-sheet-grab",
                  onPointerDown: (I) => {
                    V.current = I.clientY - h, D(I);
                  },
                  onPointerMove: Z,
                  onPointerUp: O,
                  onPointerCancel: O,
                  children: [
                    /* @__PURE__ */ n("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                    /* @__PURE__ */ n("header", { className: "mds-sheet-header", children: r !== void 0 ? r : /* @__PURE__ */ n("h2", { className: "mds-sheet-title mds-type-title-section", children: e }) })
                  ]
                }
              ),
              /* @__PURE__ */ n("div", { className: "mds-sheet-close", children: /* @__PURE__ */ n(te, { label: e, onPress: P, children: /* @__PURE__ */ n(Tn, {}) }) }),
              i ? /* @__PURE__ */ n("div", { className: "mds-sheet-actions", children: i }) : null,
              /* @__PURE__ */ n("div", { className: "mds-sheet-body", children: a })
            ]
          }
        )
      ]
    }
  );
}
const to = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked"
], It = ["day", "week", "month"];
function xr({
  value: e,
  items: t = It,
  max: a,
  weekStart: r = 0,
  onChange: i,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const [f, u] = A(!1), h = Ve(e, r), b = Ae(), g = $t(h, r, b), k = st(h, r, 1), x = re(a), v = x !== void 0 && Y(Me(k)) > Y(x), y = h.size === "day" || h.size === "week" || h.size === "month" ? lr(h.size, r, b) : void 0, N = y !== void 0 && !cr(h, y), B = ["mds-period-switcher", s].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("div", { ref: l, id: o, style: d, className: B, "data-size": h.size, ...c, children: [
    /* @__PURE__ */ n(
      te,
      {
        label: m(lt(h.size, -1)),
        onPress: () => i?.(st(h, r, -1)),
        children: /* @__PURE__ */ n(Pn, {})
      }
    ),
    t.length === 1 ? /* @__PURE__ */ n(yr, { text: g.text }) : /* @__PURE__ */ n(
      vr,
      {
        name: m("period.srName", { spoken: g.spoken }),
        text: g.text,
        onOpen: () => u(!0)
      }
    ),
    /* @__PURE__ */ n(
      te,
      {
        label: m(lt(h.size, 1)),
        onPress: () => i?.(k),
        disabled: v,
        children: /* @__PURE__ */ n(Qe, { size: 24 })
      }
    ),
    N && y ? /* @__PURE__ */ n(
      ie,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        onPress: () => i?.(y),
        children: m(Sr(h.size))
      }
    ) : null,
    /* @__PURE__ */ n("span", { className: "mds-visually-hidden", "aria-live": "polite", children: g.spoken }),
    f && t.length > 1 ? /* @__PURE__ */ n(
      Nr,
      {
        value: h,
        items: t,
        weekStart: r,
        onResize: (S) => {
          i?.(S), u(!1);
        },
        onDismiss: () => u(!1)
      }
    ) : null
  ] });
}
function vr({
  name: e,
  text: t,
  onOpen: a
}) {
  const { isPressed: r, pressProps: i } = M({ onPress: a }), s = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("button", { type: "button", className: s, "aria-label": e, ...i, children: [
    /* @__PURE__ */ n("span", { className: "mds-period-label-text mds-type-label-strong", children: t }, t),
    /* @__PURE__ */ n(Xe, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function yr({ text: e }) {
  return /* @__PURE__ */ n("span", { className: "mds-period-label", children: /* @__PURE__ */ n("span", { className: "mds-period-label-text mds-type-label-strong", children: e }, e) });
}
function Nr({
  value: e,
  items: t,
  weekStart: a,
  onResize: r,
  onDismiss: i
}) {
  const [s, o] = A(!1), d = It.filter((l) => t.includes(l)).map((l) => ({
    value: l,
    label: m(Ar(l))
  }));
  return /* @__PURE__ */ p(K, { label: m("period.sheetTitle"), onDismiss: i, children: [
    d.length > 1 ? /* @__PURE__ */ n(
      tt,
      {
        label: m("period.sizeGroup"),
        leading: d,
        value: e.size === "custom" ? "" : e.size,
        onChange: (l) => {
          r(Ve({ size: l, start: e.start }, a));
        }
      }
    ) : null,
    t.includes("custom") ? /* @__PURE__ */ n(wr, { armed: s, onArm: () => o(!0) }) : null,
    s ? /* @__PURE__ */ n(Ie, { label: m("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function wr({ armed: e, onArm: t }) {
  const { isPressed: a, pressProps: r } = M({ onPress: t }), i = [
    "mds-period-custom",
    e ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n("button", { type: "button", className: i, "aria-pressed": e, ...r, children: /* @__PURE__ */ n("span", { className: "mds-period-custom-text mds-type-body-strong", children: m("period.custom") }) });
}
function Ar(e) {
  return e === "day" ? "period.day" : e === "week" ? "period.week" : e === "month" ? "period.month" : "period.custom";
}
function lt(e, t) {
  return e === "day" ? t === -1 ? "period.srDayPrev" : "period.srDayNext" : e === "week" ? t === -1 ? "period.srWeekPrev" : "period.srWeekNext" : e === "month" ? t === -1 ? "period.srMonthPrev" : "period.srMonthNext" : t === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function Sr(e) {
  return e === "week" ? "period.thisWeek" : e === "month" ? "period.thisMonth" : "period.today";
}
const no = [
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
function Ft({ label: e, value: t, min: a, max: r, onChange: i, onDismiss: s }) {
  const [o, d] = A(() => {
    const c = re(t) ?? Ae();
    return { size: "month", start: `01/${String(c.month).padStart(2, "0")}/${c.year}` };
  }), l = o.start.slice(3);
  return /* @__PURE__ */ p(K, { label: e, onDismiss: s, children: [
    /* @__PURE__ */ n(xr, { items: ["month"], value: o, onChange: d }),
    /* @__PURE__ */ n(
      mr,
      {
        className: "mds-date-sheet-grid",
        month: l,
        mode: "single",
        weekStart: 0,
        value: Pr(t, l) ? t : void 0,
        min: a,
        max: r,
        onChange: (c) => typeof c == "string" && i?.(c)
      },
      l
    )
  ] });
}
function Pr(e, t) {
  const a = re(e);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === t : !1;
}
function ao({
  label: e,
  value: t,
  min: a,
  max: r,
  onChange: i,
  optional: s = !1,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: c,
  style: f,
  ref: u,
  ...h
}) {
  const [b, g] = A(!1), k = [
    "mds-date-field",
    d === "error" ? "mds-date-field--error" : "",
    o ? "mds-date-field--disabled" : "",
    l
  ].filter(Boolean).join(" "), x = t !== void 0 ? $t({ size: "day", start: t }, 0).spoken : void 0, v = x !== void 0 ? m("datePicker.srName", { label: e, date: x }) : e;
  return /* @__PURE__ */ p("span", { ref: u, id: c, style: f, className: k, ...h, children: [
    /* @__PURE__ */ n("span", { className: "mds-date-field-label mds-type-label", children: e }),
    /* @__PURE__ */ n(
      Br,
      {
        name: v,
        text: t,
        disabled: o,
        error: d === "error",
        onOpen: () => g(!0),
        hasValue: t !== void 0,
        optional: s,
        onClearValue: () => i?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ n("span", { className: "mds-date-field-error mds-type-caption", children: m("dateQuick.choose") }) : null,
    b ? /* @__PURE__ */ n(
      Ft,
      {
        label: e,
        value: t,
        min: a,
        max: r,
        onChange: (y) => {
          i?.(y), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function Br({
  name: e,
  text: t,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  optional: o,
  onClearValue: d
}) {
  const { isPressed: l, pressProps: c } = M({ onPress: i, disabled: a }), f = [
    "mds-text-field-input",
    "mds-picker-field-box",
    l ? "mds-picker-field-box--pressed" : "",
    r ? "mds-date-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        className: f,
        "aria-label": e,
        disabled: a,
        ...c,
        children: [
          t ? /* @__PURE__ */ n("span", { className: "mds-date-field-text", children: t }) : /* @__PURE__ */ n("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ n(Tt, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    o && s ? /* @__PURE__ */ n(te, { label: m("sr.clear"), disabled: a, onPress: d, children: /* @__PURE__ */ n(Ne, { size: 20 }) }) : null
  ] });
}
const ro = [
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
function Re(e) {
  if (!e) return Number.NaN;
  const t = e.split("/");
  if (t.length !== 3) return Number.NaN;
  const a = Number.parseInt(t[0], 10), r = Number.parseInt(t[1], 10), i = Number.parseInt(t[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i) ? Number.NaN : i * 1e4 + r * 100 + a;
}
function io({
  label: e,
  value: t,
  items: a,
  min: r,
  max: i,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: c,
  style: f,
  ref: u,
  ...h
}) {
  const [b, g] = A(!1), k = a.some((N) => N.value === t), x = t !== void 0 && !k ? t : void 0, v = (N) => {
    const B = Re(N), S = Re(r), w = Re(i);
    return !!(Number.isFinite(B) && Number.isFinite(S) && B < S || Number.isFinite(B) && Number.isFinite(w) && B > w);
  }, y = [
    "mds-date-quick",
    d === "error" ? "mds-date-quick--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "div",
    {
      ref: u,
      id: c,
      style: f,
      className: y,
      role: "radiogroup",
      "aria-label": e,
      "data-value": t ?? "",
      ...h,
      children: [
        /* @__PURE__ */ p("div", { className: "mds-date-quick-row", children: [
          a.map((N) => /* @__PURE__ */ n(
            Hr,
            {
              item: N,
              selected: N.value === t,
              disabled: o || v(N.value),
              onChange: s
            },
            N.value
          )),
          /* @__PURE__ */ n(
            Mr,
            {
              customDate: x,
              disabled: o,
              onChange: s,
              onOpenSheet: () => g(!0)
            }
          )
        ] }),
        d === "error" ? /* @__PURE__ */ n("span", { className: "mds-date-quick-error mds-type-caption", children: m("dateQuick.choose") }) : null,
        b ? /* @__PURE__ */ n(
          Ft,
          {
            label: m("dateQuick.other"),
            value: x,
            min: r,
            max: i,
            onChange: (N) => {
              s?.(N), g(!1);
            },
            onDismiss: () => g(!1)
          }
        ) : null
      ]
    }
  );
}
function Hr({
  item: e,
  selected: t,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = M({ onPress: () => r?.(e.value), disabled: a }), o = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    t ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      role: "radio",
      className: o,
      "aria-checked": t,
      "aria-label": m("dateQuick.chipName", { label: e.label, value: e.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: /* @__PURE__ */ n("span", { className: "mds-filter-chip-label", children: e.label })
    }
  );
}
function Mr({
  customDate: e,
  disabled: t,
  onChange: a,
  onOpenSheet: r
}) {
  const i = e !== void 0, { isPressed: s, pressProps: o } = M({
    onPress: () => i ? a?.(e) : r(),
    disabled: t
  }), d = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    "mds-date-quick-chip--other",
    i ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": i,
      "aria-label": i ? e : m("dateQuick.other"),
      disabled: t,
      "data-ds-exempt": t ? void 0 : "",
      ...o,
      children: i ? /* @__PURE__ */ n("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: e }) : /* @__PURE__ */ p(ne, { children: [
        /* @__PURE__ */ n(Tt, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ n("span", { className: "mds-filter-chip-label", children: m("dateQuick.other") })
      ] })
    }
  );
}
const so = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function Tr(e) {
  return e < 10 ? `0${e}` : String(e);
}
function Lt(e) {
  const t = Math.max(0, Math.min(1439, Math.round(e))), a = Math.floor(t / 60), r = t % 60, i = a < 12, o = `${a % 12 === 0 ? 12 : a % 12}:${Tr(r)}`;
  return {
    text: `${o} ${m(i ? "time.am" : "time.pm")}`,
    spoken: `${o} ${m(i ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const ct = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function oo({
  label: e,
  value: t,
  step: a = 15,
  min: r,
  max: i,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: c,
  style: f,
  ref: u,
  ...h
}) {
  const [b, g] = A(!1), k = t !== void 0 ? Lt(t) : void 0, x = [
    "mds-time-field",
    d === "error" ? "mds-time-field--error" : "",
    o ? "mds-time-field--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("span", { ref: u, id: c, style: f, className: x, ...h, children: [
    /* @__PURE__ */ n("span", { className: "mds-time-field-label mds-type-label", children: e }),
    /* @__PURE__ */ n(
      Cr,
      {
        label: e,
        formatted: k,
        disabled: o,
        error: d === "error",
        onOpen: () => g(!0),
        hasValue: t !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ n("span", { className: "mds-time-field-error mds-type-caption", children: m("timePicker.choose") }) : null,
    b ? /* @__PURE__ */ n(
      jr,
      {
        label: e,
        value: t,
        step: a,
        min: r,
        max: i,
        onApply: (v) => {
          s?.(v), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function Cr({
  label: e,
  formatted: t,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: d, pressProps: l } = M({ onPress: i, disabled: a }), c = t ? m("timePicker.srName", { label: e, time: t.spoken }) : e, f = [
    "mds-text-field-input",
    "mds-picker-field-box",
    d ? "mds-picker-field-box--pressed" : "",
    r ? "mds-time-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        className: f,
        "aria-label": c,
        disabled: a,
        "data-ds-exempt": "",
        ...l,
        children: [
          t ? /* @__PURE__ */ n("span", { className: "mds-time-field-text", children: t.text }) : /* @__PURE__ */ n("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ n(Aa, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    s ? /* @__PURE__ */ n(te, { label: m("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ n(Ne, { size: 20 }) }) : null
  ] });
}
function jr({
  label: e,
  value: t,
  step: a,
  min: r,
  max: i,
  onApply: s,
  onDismiss: o
}) {
  const [d, l] = A(t), [c, f] = A(t !== void 0 && t >= 720 ? "pm" : "am"), u = d !== void 0 ? Lt(d) : void 0, h = c === "am", b = Zr(a), g = (y) => (r === void 0 || y >= r) && (i === void 0 || y <= i), k = (y) => b.some((N) => g(Oe(y, N, h))), x = (y) => ct.some((N) => g(Oe(N, y, h))), v = () => {
    d !== void 0 && s(d);
  };
  return /* @__PURE__ */ p(K, { variant: "form", label: e, onDismiss: o, children: [
    /* @__PURE__ */ n("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ n("span", { className: "mds-time-sheet-value mds-type-number-lg", children: u ? u.text : m("money.missing") }) }),
    /* @__PURE__ */ n(
      tt,
      {
        label: m("time.periodGroup"),
        leading: [
          { value: "am", label: m("time.am") },
          { value: "pm", label: m("time.pm") }
        ],
        value: c,
        onChange: (y) => {
          if (f(y === "pm" ? "pm" : "am"), d === void 0) return;
          const N = Math.floor(d / 60), B = N % 12 === 0 ? 12 : N % 12, S = y === "pm" ? 12 : 0, w = B % 12 + S;
          l(w * 60 + d % 60);
        }
      }
    ),
    /* @__PURE__ */ n(
      mt,
      {
        title: m("time.hour"),
        options: ct.map((y) => ({
          value: String(y),
          label: String(y),
          disabled: !k(y)
        })),
        selected: d === void 0 ? void 0 : String(Math.floor(d / 60) % 12 === 0 ? 12 : Math.floor(d / 60) % 12),
        onChange: (y) => {
          const N = Number.parseInt(y, 10), B = d === void 0 ? 0 : d % 60;
          l(Oe(N, B, h));
        }
      }
    ),
    /* @__PURE__ */ n(
      mt,
      {
        title: m("time.minutes"),
        options: b.map((y) => ({
          value: String(y),
          label: y < 10 ? `0${y}` : String(y),
          disabled: !x(y)
        })),
        selected: d === void 0 ? void 0 : String(d % 60),
        onChange: (y) => {
          const N = Number.parseInt(y, 10), B = d === void 0 ? 12 : Math.floor(d / 60);
          l(B * 60 + N);
        }
      }
    ),
    /* @__PURE__ */ n(Ie, { label: m("timePicker.apply"), onPress: v, disabled: d === void 0, leading: !0 })
  ] });
}
function Oe(e, t, a) {
  return (e % 12 + (a ? 0 : 12)) * 60 + t;
}
function Zr(e) {
  const t = e > 0 && 60 % e === 0 ? e : 15;
  return Array.from({ length: 60 / t }, (a, r) => r * t);
}
function mt({
  title: e,
  options: t,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ p("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ n("span", { className: "mds-time-slot-title mds-type-label-strong", children: e }),
    /* @__PURE__ */ n("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": e, children: t.map((i) => /* @__PURE__ */ n(
      $r,
      {
        option: i,
        selected: i.value === a,
        onChange: r
      },
      i.value
    )) })
  ] });
}
function $r({
  option: e,
  selected: t,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = M({ onPress: () => a(e.value), disabled: e.disabled }), s = [
    "mds-filter-chip",
    "mds-time-slot-chip",
    t ? "mds-filter-chip--selected" : "",
    r ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      role: "radio",
      className: s,
      "aria-checked": t,
      "aria-label": e.label,
      disabled: e.disabled,
      "data-ds-exempt": e.disabled ? void 0 : "",
      ...i,
      children: /* @__PURE__ */ n("span", { className: "mds-filter-chip-label mds-time-slot-chip-label", children: e.label })
    }
  );
}
const lo = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function Vr(e) {
  return e === 1 ? m("duration.hourOne") : e === 2 ? m("duration.hourTwo") : `${e} ${e >= 3 && e <= 10 ? m("duration.hourFew") : m("duration.hourMany")}`;
}
function Ir(e) {
  return e === 1 ? m("duration.minuteOne") : e === 2 ? m("duration.minuteTwo") : `${e} ${e >= 3 && e <= 10 ? m("duration.minuteFew") : m("duration.minuteMany")}`;
}
function Ue(e) {
  const t = Math.max(0, Math.min(1440, Math.round(e))), a = Math.floor(t / 60), r = t % 60, i = [];
  return a > 0 && i.push(Vr(a)), r === 30 && a > 0 ? i.push(m("duration.half")) : r > 0 && i.push(`${a > 0 ? m("duration.and") : ""}${Ir(r)}`), i.join(" ");
}
const Fr = [15, 30, 45, 60, 90, 120, 180, 240];
function co({
  label: e,
  value: t,
  min: a = 15,
  max: r = 720,
  step: i = 15,
  onChange: s,
  disabled: o = !1,
  className: d,
  id: l,
  style: c,
  ref: f,
  ...u
}) {
  const [h, b] = A(!1), g = [
    "mds-duration-field",
    o ? "mds-duration-field--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("span", { ref: f, id: l, style: c, className: g, ...u, children: [
    /* @__PURE__ */ n("span", { className: "mds-duration-field-label mds-type-label", children: e }),
    /* @__PURE__ */ n(
      Lr,
      {
        label: e,
        text: t !== void 0 ? Ue(t) : void 0,
        disabled: o,
        onOpen: () => b(!0),
        hasValue: t !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    h ? /* @__PURE__ */ n(
      Dr,
      {
        label: e,
        value: t,
        min: a,
        max: r,
        step: i,
        onApply: (k) => {
          s?.(k), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function Lr({
  label: e,
  text: t,
  disabled: a,
  onOpen: r,
  hasValue: i,
  onClearValue: s
}) {
  const { isPressed: o, pressProps: d } = M({ onPress: r, disabled: a }), l = t ? m("durationPicker.srName", { label: e, duration: t }) : e, c = [
    "mds-text-field-input",
    "mds-picker-field-box",
    o ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        className: c,
        "aria-label": l,
        disabled: a,
        "data-ds-exempt": "",
        ...d,
        children: /* @__PURE__ */ n("span", { className: "mds-duration-field-text", children: t ?? "" })
      }
    ),
    i ? /* @__PURE__ */ n(te, { label: m("sr.clear"), disabled: a, onPress: s, children: /* @__PURE__ */ n(Ne, { size: 20 }) }) : null
  ] });
}
function Dr({
  label: e,
  value: t,
  min: a,
  max: r,
  step: i,
  onApply: s,
  onDismiss: o
}) {
  const [d, l] = A(t), c = d !== void 0 ? Ue(d) : void 0;
  return /* @__PURE__ */ p(K, { label: e, onDismiss: o, children: [
    /* @__PURE__ */ n("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ n("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: c ?? m("money.missing") }) }),
    /* @__PURE__ */ n("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": m("duration.common"), children: Fr.map((f) => /* @__PURE__ */ n(
      Er,
      {
        label: Ue(f),
        selected: d === f,
        onChange: () => l(f)
      },
      f
    )) }),
    /* @__PURE__ */ p("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ n("span", { className: "mds-duration-other-title mds-type-label-strong", children: m("duration.other") }),
      /* @__PURE__ */ n(
        ir,
        {
          label: m("duration.other"),
          value: d,
          min: a,
          max: r,
          step: i,
          onChange: (f) => l(Math.min(Math.max(f, a), r))
        }
      ),
      /* @__PURE__ */ n("span", { className: "mds-visually-hidden", "aria-live": "polite", children: c ?? "" }),
      /* @__PURE__ */ n("span", { className: "mds-duration-other-text mds-type-body", children: c ?? "" })
    ] }),
    /* @__PURE__ */ n(
      Ie,
      {
        label: m("durationPicker.apply"),
        onPress: () => d !== void 0 && s(d),
        disabled: d === void 0,
        leading: !0
      }
    )
  ] });
}
function Er({
  label: e,
  selected: t,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = M({ onPress: a }), s = [
    "mds-filter-chip",
    "mds-duration-common-chip",
    t ? "mds-filter-chip--selected" : "",
    r ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      role: "radio",
      className: s,
      "aria-checked": t,
      "aria-label": e,
      "data-ds-exempt": "",
      ...i,
      children: /* @__PURE__ */ n("span", { className: "mds-filter-chip-label mds-duration-common-chip-label", children: e })
    }
  );
}
const mo = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function Rr({
  label: e,
  trailing: t,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  return /* @__PURE__ */ p(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-empty-state", a].filter(Boolean).join(" "),
      ...o,
      children: [
        /* @__PURE__ */ n("p", { className: "mds-empty-state-sentence", children: e }),
        t ? /* @__PURE__ */ n("div", { className: "mds-empty-state-action", children: t }) : null
      ]
    }
  );
}
const uo = ["default", "withAction"], Or = {
  done: ea,
  waiting: na
};
function zr(e) {
  let t = e.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return t.length > a.length && t.startsWith(a) && (t = t.slice(a.length)), t ? Array.from(t)[0] : void 0;
}
function Fe({
  size: e = "md",
  variant: t = "surface",
  value: a,
  tone: r,
  children: i,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const f = r === "done" || r === "waiting" ? Or[r] : null, u = i ? void 0 : a ? zr(a) : void 0, h = [
    "mds-entity-mark",
    `mds-entity-mark--${e}`,
    t === "canvas" ? "mds-entity-mark--canvas" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("span", { ref: l, id: o, style: d, className: h, "aria-hidden": "true", ...c, children: [
    i ?? (u ? /* @__PURE__ */ n("span", { className: "mds-entity-mark-initial", children: u }) : null),
    f ? /* @__PURE__ */ n("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ n(f, { size: 14 }) }) : null
  ] });
}
const ho = [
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
function Dt({
  leading: e,
  tone: t,
  label: a,
  caption: r,
  value: i,
  trailing: s,
  onPress: o,
  landed: d = !1,
  disabled: l = !1,
  className: c,
  id: f,
  style: u,
  ref: h,
  ...b
}) {
  const { isPressed: g, pressProps: k } = M({ onPress: () => o?.(), disabled: l }), x = o !== void 0, v = [
    "mds-object-row",
    ut(e) ? "mds-object-row--icon" : "",
    g ? "mds-object-row--pressed" : "",
    d ? "mds-object-row--landed" : "",
    l ? "mds-object-row--disabled" : "",
    x ? "" : "mds-object-row--passive",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    x ? "button" : "div",
    {
      ref: h,
      id: f,
      style: u,
      type: x ? "button" : void 0,
      className: v,
      disabled: x ? l : void 0,
      ...x ? k : {},
      ...b,
      children: [
        ut(e) ? (
          /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
             icon 20 in text-secondary — no 44 mark box, a row-plain height. */
          /* @__PURE__ */ n("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: e })
        ) : /* @__PURE__ */ n(Fe, { size: "md", tone: t, value: typeof e == "string" ? e : a }),
        /* @__PURE__ */ p("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ n("span", { className: "mds-object-row-title mds-type-body-strong", children: a }),
          r ? /* @__PURE__ */ n("span", { className: "mds-object-row-caption mds-type-caption", children: r }) : null
        ] }),
        i !== void 0 || s ? /* @__PURE__ */ p("span", { className: "mds-object-row-end", children: [
          i !== void 0 ? /* @__PURE__ */ n("span", { className: "mds-object-row-value mds-type-amount-row", children: typeof i == "string" ? /* @__PURE__ */ n("bdi", { dir: "ltr", children: i }) : (
            /* A Money node renders itself (its own LTR isolation, sign,
               unit and hidden-amounts behaviour) — never re-wrapped. */
            i
          ) }) : null,
          s ? /* @__PURE__ */ n("span", { className: "mds-object-row-time mds-type-caption", children: s }) : null
        ] }) : null
      ]
    }
  );
}
const po = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function z({
  variant: e,
  className: t,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  return /* @__PURE__ */ n(
    "span",
    {
      ref: i,
      id: a,
      style: r,
      "aria-hidden": "true",
      className: ["mds-skeleton", `mds-skeleton--${e}`, t].filter(Boolean).join(" "),
      ...s
    }
  );
}
const fo = ["body", "caption", "hero", "mark"], _r = [0, 1, 2];
function bo({
  label: e,
  value: t,
  items: a = [],
  mode: r = "client",
  loading: i = !1,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: c,
  style: f,
  ref: u,
  ...h
}) {
  const [b, g] = A(!1), k = [
    "mds-party-field",
    d === "error" ? "mds-party-field--error" : "",
    o ? "mds-party-field--disabled" : "",
    l
  ].filter(Boolean).join(" "), x = t !== void 0 ? m("party.srName", { label: e, name: t.label }) : m("party.srNone", { label: e });
  return /* @__PURE__ */ p("span", { ref: u, id: c, style: f, className: k, ...h, children: [
    /* @__PURE__ */ n("span", { className: "mds-party-field-label mds-type-label", children: e }),
    /* @__PURE__ */ n(
      Gr,
      {
        name: x,
        party: t,
        disabled: o,
        error: d === "error",
        onOpen: () => g(!0),
        hasValue: t !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ n("span", { className: "mds-party-field-error mds-type-caption", children: m("party.choose") }) : null,
    b ? /* @__PURE__ */ n(
      Yr,
      {
        label: e,
        value: t,
        items: a,
        mode: r,
        loading: i,
        onPick: (v) => {
          s?.(v), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function Gr({
  name: e,
  party: t,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: d, pressProps: l } = M({ onPress: i, disabled: a }), c = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    d ? "mds-picker-field-box--pressed" : "",
    r ? "mds-party-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        className: c,
        "aria-label": e,
        disabled: a,
        ...l,
        children: t ? /* @__PURE__ */ p(ne, { children: [
          /* @__PURE__ */ n(Fe, { size: "sm", value: t.label }),
          /* @__PURE__ */ n("span", { className: "mds-party-field-name mds-type-body", children: t.label })
        ] }) : /* @__PURE__ */ n("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    s ? /* @__PURE__ */ n(te, { label: m("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ n(Ne, { size: 20 }) }) : null
  ] });
}
function Yr({
  label: e,
  value: t,
  items: a,
  mode: r,
  loading: i,
  onPick: s,
  onDismiss: o
}) {
  const [d, l] = A(""), c = F(null);
  q(() => {
    c.current?.querySelector("input")?.focus();
  }, []);
  const f = d.trim().toLowerCase(), u = f ? a.filter((k) => k.label.toLowerCase().includes(f)) : a, h = f && a.some((k) => k.label.trim().toLowerCase() === f), b = d.trim(), g = b !== "" && !h;
  return /* @__PURE__ */ n(K, { label: e, onDismiss: o, children: /* @__PURE__ */ p("div", { ref: c, className: "mds-party-sheet", children: [
    /* @__PURE__ */ n(
      Ct,
      {
        label: e,
        placeholder: m("search.in", { area: e }),
        value: d,
        onChange: l
      }
    ),
    i ? /* @__PURE__ */ n("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: _r.map((k) => /* @__PURE__ */ p("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ n(z, { variant: "mark" }),
      /* @__PURE__ */ p("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ n(z, { variant: "body" }),
        /* @__PURE__ */ n(z, { variant: "caption" })
      ] })
    ] }, k)) }) : u.length === 0 && !g ? a.length === 0 ? /* @__PURE__ */ n(Rr, { label: m("party.empty") }) : null : /* @__PURE__ */ p("div", { className: "mds-party-rows", role: "listbox", "aria-label": e, children: [
      g ? /* @__PURE__ */ n(
        Ur,
        {
          name: b,
          role: r,
          onPick: () => s({ value: b, label: b })
        }
      ) : null,
      u.map((k) => /* @__PURE__ */ n(
        qr,
        {
          party: k,
          selected: t?.value === k.value,
          onPick: () => s(k)
        },
        k.value
      ))
    ] })
  ] }) });
}
function qr({
  party: e,
  selected: t,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = M({ onPress: a }), s = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n("div", { className: s, role: "option", "aria-selected": t, children: /* @__PURE__ */ n(
    Dt,
    {
      label: e.label,
      caption: e.caption,
      leading: e.label,
      value: e.debt !== void 0 ? /* @__PURE__ */ n(we, { value: e.debt, debt: "forYou" }) : void 0,
      trailing: t ? /* @__PURE__ */ n(fe, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...i
    }
  ) });
}
function Ur({
  name: e,
  role: t,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = M({ onPress: a }), s = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), o = t === "supplier" ? "party.roleSupplier" : t === "party" ? "party.roleParty" : "party.roleClient", d = m("party.add", { name: e, role: m(o) }), l = m("party.srAdd", { name: e, role: m(o) });
  return /* @__PURE__ */ p(
    "button",
    {
      type: "button",
      className: s,
      "aria-label": l,
      ...i,
      children: [
        /* @__PURE__ */ n("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ n(He, { size: 20 }) }),
        /* @__PURE__ */ n("span", { className: "mds-party-add-text mds-type-body-strong", children: d })
      ]
    }
  );
}
const go = [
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
function ko({
  label: e,
  items: t,
  value: a,
  direction: r = "out",
  onChange: i,
  disabled: s = !1,
  state: o = "idle",
  className: d,
  id: l,
  style: c,
  ref: f,
  ...u
}) {
  const [h, b] = A(!1), g = [
    "mds-fund-picker",
    o === "error" ? "mds-fund-picker--error" : "",
    s ? "mds-fund-picker--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("div", { ref: f, id: l, style: c, className: g, "data-count": t.length, ...u, children: [
    t.length === 1 ? /* @__PURE__ */ n(Wr, { fund: t[0], direction: r, disabled: s, onOpen: () => b(!0) }) : t.length <= 4 ? /* @__PURE__ */ n(
      Kr,
      {
        label: e,
        items: t,
        value: a,
        disabled: s,
        onChange: i
      }
    ) : /* @__PURE__ */ n(ne, { children: /* @__PURE__ */ n(
      Xr,
      {
        label: e,
        fund: t.find((k) => k.value === a),
        disabled: s,
        onOpen: () => b(!0)
      }
    ) }),
    o === "error" && t.length > 1 && a === void 0 ? /* @__PURE__ */ n("span", { className: "mds-fund-picker-error mds-type-caption", children: m("fund.choose") }) : null,
    h ? /* @__PURE__ */ n(
      Jr,
      {
        label: e,
        items: t,
        value: a,
        onPick: (k) => {
          i?.(k), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function Wr({
  fund: e,
  direction: t,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = M({ onPress: r, disabled: a }), o = [
    "mds-fund-single",
    i ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("button", { type: "button", className: o, disabled: a, ...s, children: [
    /* @__PURE__ */ n("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: e.leading }),
    /* @__PURE__ */ n("span", { className: "mds-fund-single-prefix mds-type-label", children: m(t === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ n("span", { className: "mds-fund-single-name mds-type-body-strong", children: e.label })
  ] });
}
function Kr({
  label: e,
  items: t,
  value: a,
  disabled: r,
  onChange: i
}) {
  const { hidden: s } = le();
  return /* @__PURE__ */ p("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ n("span", { className: "mds-fund-chips-label mds-type-label", children: e }),
    /* @__PURE__ */ n("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": e, children: t.map((o) => /* @__PURE__ */ n(
      Qr,
      {
        fund: o,
        selected: o.value === a,
        hidden: s,
        disabled: r,
        onChange: () => i?.(o.value)
      },
      o.value
    )) })
  ] });
}
function Qr({
  fund: e,
  selected: t,
  hidden: a,
  disabled: r,
  onChange: i
}) {
  const { isPressed: s, pressProps: o } = M({ onPress: i, disabled: r || e.disabled }), d = [
    "mds-filter-chip",
    "mds-fund-chip",
    t ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let l = e.label;
  if (e.balance !== void 0) {
    const c = xe(e.balance, { hidden: a, texts: U() });
    l = m("fund.srChip", { name: l, balance: c.aria });
  }
  return e.disabled && (l = m("fund.srChipDisabled", { name: l })), /* @__PURE__ */ p(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": t,
      "aria-label": l,
      disabled: r || e.disabled,
      "data-ds-exempt": "",
      ...o,
      children: [
        /* @__PURE__ */ n("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: e.leading }),
        /* @__PURE__ */ n("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: e.label }),
        e.balance !== void 0 ? /* @__PURE__ */ n("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ n(we, { value: e.balance }) }) : null
      ]
    }
  );
}
function Xr({
  label: e,
  fund: t,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = M({ onPress: r, disabled: a }), o = [
    "mds-text-field-input",
    "mds-picker-field-box",
    i ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ n("span", { className: "mds-fund-field-label mds-type-label", children: e }),
    /* @__PURE__ */ n("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ n("button", { type: "button", className: o, "aria-label": e, disabled: a, ...s, children: t ? /* @__PURE__ */ p(ne, { children: [
      /* @__PURE__ */ n("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: t.leading }),
      /* @__PURE__ */ n("span", { className: "mds-fund-field-name mds-type-body", children: t.label })
    ] }) : /* @__PURE__ */ n("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function Jr({
  label: e,
  items: t,
  value: a,
  onPick: r,
  onDismiss: i
}) {
  return /* @__PURE__ */ n(K, { label: e, onDismiss: i, children: /* @__PURE__ */ n("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": e, children: t.map((s) => {
    const o = s.disabled;
    return /* @__PURE__ */ n(
      Dt,
      {
        label: s.label,
        leading: s.leading,
        value: s.balance !== void 0 ? /* @__PURE__ */ n(we, { value: s.balance }) : void 0,
        trailing: s.value === a ? /* @__PURE__ */ n(fe, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: o,
        onPress: o ? void 0 : () => r(s.value)
      },
      s.value
    );
  }) }) });
}
const xo = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function nt({
  label: e,
  caption: t,
  value: a,
  onPress: r,
  onDismiss: i,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const f = F(null);
  return q(() => {
    f.current?.focus();
  }, []), /* @__PURE__ */ n(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: ["mds-confirm-sheet", s].filter(Boolean).join(" "),
      ...c,
      children: /* @__PURE__ */ p(
        K,
        {
          label: e,
          onDismiss: i,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ p("div", { className: "mds-confirm-sheet-head", children: [
              /* @__PURE__ */ n("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ n(ra, {}) }),
              /* @__PURE__ */ n("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: e }),
              /* @__PURE__ */ n("p", { className: "mds-confirm-sheet-sentence", children: t })
            ] }),
            /* @__PURE__ */ p("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ n(
                ie,
                {
                  ref: f,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: i,
                  children: m("button.back")
                }
              ),
              /* @__PURE__ */ n(ie, { variant: "danger", className: "mds-confirm-sheet-confirm", onPress: r, children: a })
            ] })
          ]
        }
      )
    }
  );
}
const vo = [
  "default",
  "focused",
  "pressed"
], ei = {
  done: Pt,
  waiting: En,
  problem: Je,
  info: zn
}, ti = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function ni({
  tone: e,
  label: t,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const d = e === "neutral" ? null : ei[e], l = ["mds-status-badge", `mds-status-badge--${e}`, a].filter(Boolean).join(" ");
  return /* @__PURE__ */ n("span", { ref: s, id: r, style: i, className: l, ...o, children: /* @__PURE__ */ p("span", { className: "mds-status-badge-content", children: [
    d ? /* @__PURE__ */ n(d, { size: 14 }) : null,
    /* @__PURE__ */ n("span", { className: "mds-status-badge-label", children: t ?? m(ti[e]) })
  ] }, e) });
}
const yo = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel"
], ai = 5 * 1024 * 1024, ri = "image/jpeg,image/png,image/webp", ii = ["image/jpeg", "image/png", "image/webp"], si = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function No({
  label: e,
  items: t,
  max: a = 6,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: c,
  ...f
}) {
  const [u, h] = A([]), [b, g] = A(void 0), [k, x] = A(void 0), [v, y] = A(void 0), N = F(null), B = ["mds-photo-uploader", i ? "mds-photo-uploader--disabled" : "", o].filter(Boolean).join(" "), S = F(""), [w, j] = A(""), T = (P) => {
    if (!P || P.length === 0) return;
    const Z = [], V = [];
    for (const D of Array.from(P)) {
      if (D.size > ai) {
        Z.includes("photo.tooBig") || Z.push("photo.tooBig");
        continue;
      }
      if (!ii.includes(D.type)) {
        Z.includes("photo.badType") || Z.push("photo.badType");
        continue;
      }
      if (t.length + V.length >= a) {
        Z.includes("photo.tooMany") || Z.push("photo.tooMany");
        continue;
      }
      V.push({ value: `${D.name}-${D.size}`, url: URL.createObjectURL(D), state: "uploading" });
    }
    V.length > 0 ? (h(Z.filter((D) => D !== "photo.tooMany" || V.length === 0)), S.current = m("photo.srUploading"), j(S.current), r?.([...t, ...V]), Z.length > 0 && h(Z)) : h(Z);
  }, $ = (P, Z) => {
    const V = t.findIndex((G) => G.value === P), D = V + Z;
    if (V < 0 || D < 0 || D >= t.length) return t;
    const O = [...t];
    return [O[V], O[D]] = [O[D], O[V]], O;
  }, C = t.find((P) => P.value === b);
  return /* @__PURE__ */ p("div", { ref: c, id: d, style: l, className: B, ...f, children: [
    /* @__PURE__ */ p("div", { className: "mds-photo-grid", role: "list", "aria-label": e, children: [
      t.length < a ? /* @__PURE__ */ n(
        oi,
        {
          disabled: i,
          onOpen: () => N.current?.click()
        }
      ) : null,
      t.map((P, Z) => /* @__PURE__ */ n(
        di,
        {
          item: P,
          index: Z,
          total: t.length,
          disabled: i,
          dragging: v === P.value,
          onMenu: () => g(P.value),
          onRetry: () => r?.(
            t.map((V) => V.value === P.value ? { ...V, state: "uploading" } : V)
          ),
          onDragStart: () => y(P.value),
          onDragOver: (V) => {
            if (V !== P.value) {
              const D = t.findIndex((G) => G.value === P.value), O = t.findIndex((G) => G.value === V);
              if (D >= 0 && O >= 0) {
                const G = [...t];
                [G[D], G[O]] = [G[O], G[D]], r?.(G);
              }
            }
          },
          onDragEnd: () => y(void 0)
        },
        P.value
      ))
    ] }),
    u.length > 0 ? /* @__PURE__ */ n("div", { className: "mds-photo-rejections", children: u.map((P) => /* @__PURE__ */ n("span", { className: "mds-photo-rejection mds-type-caption", children: m(si[P]) }, P)) }) : null,
    s === "error" && t.length === 0 ? /* @__PURE__ */ n("span", { className: "mds-photo-error mds-type-caption", children: m("photo.needOne") }) : null,
    /* @__PURE__ */ n("span", { className: "mds-visually-hidden", "aria-live": "polite", children: w }),
    /* @__PURE__ */ n(
      "input",
      {
        ref: N,
        type: "file",
        accept: ri,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: i,
        onChange: (P) => {
          T(P.target.files), P.target.value = "";
        }
      }
    ),
    C ? /* @__PURE__ */ n(K, { label: e, onDismiss: () => g(void 0), children: /* @__PURE__ */ p("div", { className: "mds-photo-menu", role: "menu", "aria-label": e, children: [
      ze(C, t) > 0 ? /* @__PURE__ */ n(Be, { label: m("photo.makeCover"), onPress: () => {
        r?.([C, ...t.filter((P) => P.value !== C.value)]), g(void 0);
      } }) : null,
      ze(C, t) > 0 ? /* @__PURE__ */ n(Be, { label: m("photo.moveEarlier"), onPress: () => {
        r?.($(C.value, -1)), g(void 0);
      } }) : null,
      ze(C, t) < t.length - 1 ? /* @__PURE__ */ n(Be, { label: m("photo.moveLater"), onPress: () => {
        r?.($(C.value, 1)), g(void 0);
      } }) : null,
      /* @__PURE__ */ n(Be, { label: m("photo.delete"), danger: !0, onPress: () => {
        x(C.value), g(void 0);
      } })
    ] }) }) : null,
    k ? /* @__PURE__ */ n(
      nt,
      {
        label: m("photo.confirmTitle"),
        caption: m("photo.confirmCaption"),
        value: m("photo.delete"),
        onPress: () => {
          r?.(t.filter((P) => P.value !== k)), x(void 0);
        },
        onDismiss: () => x(void 0)
      }
    ) : null
  ] });
}
function ze(e, t) {
  return t.findIndex((a) => a.value === e.value);
}
function oi({ disabled: e, onOpen: t }) {
  const { isPressed: a, pressProps: r } = M({ onPress: t, disabled: e }), i = [
    "mds-photo-tile",
    "mds-photo-add",
    a ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "button",
    {
      type: "button",
      className: i,
      "aria-label": m("photo.add"),
      disabled: e,
      "data-ds-check": "photo-uploader",
      ...r,
      children: [
        /* @__PURE__ */ n(Pa, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ n("span", { className: "mds-photo-add-label mds-type-caption-strong", children: m("photo.add") })
      ]
    }
  );
}
function di({
  item: e,
  index: t,
  total: a,
  disabled: r,
  dragging: i,
  onMenu: s,
  onRetry: o,
  onDragStart: d,
  onDragOver: l,
  onDragEnd: c
}) {
  const f = t === 0, u = e.state === "uploading", h = e.state === "failed", b = f ? m("photo.srTileCover", { index: t + 1, total: a, cover: m("photo.cover") }) : m("photo.srTile", { index: t + 1, total: a }), { pressProps: g } = M({
    onPress: () => {
    },
    onLongPress: d,
    disabled: r || u
  }), k = [
    "mds-photo-tile",
    "mds-photo-photo",
    u ? "mds-photo-photo--uploading" : "",
    h ? "mds-photo-photo--failed" : "",
    i ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return q(() => {
    if (h) {
      const x = document.createElement("span");
      x.className = "mds-visually-hidden", x.setAttribute("role", "alert"), x.textContent = m("photo.srFailed"), document.body.appendChild(x);
      const v = window.setTimeout(() => x.remove(), 100);
      return () => {
        window.clearTimeout(v), x.remove();
      };
    }
  }, [h]), /* @__PURE__ */ p(
    "div",
    {
      className: k,
      role: "listitem",
      "aria-label": h ? m("photo.srTileFailed", { name: b }) : b,
      onPointerOver: i ? (x) => {
        const v = x.currentTarget.dataset.photo;
        v && l(v);
      } : void 0,
      "data-photo": e.value,
      children: [
        /* @__PURE__ */ n("div", { className: "mds-photo-frame", ...i ? {} : g, onPointerUp: i ? c : void 0, children: e.url ? /* @__PURE__ */ n("img", { src: e.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ n("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        f ? /* @__PURE__ */ n("span", { className: "mds-photo-cover", children: /* @__PURE__ */ n(ni, { tone: "neutral", label: m("photo.cover") }) }) : null,
        !u && !h ? /* @__PURE__ */ n("span", { className: "mds-photo-more", children: /* @__PURE__ */ n(te, { label: m("photo.more"), onPress: s, disabled: r, children: /* @__PURE__ */ n("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ n(Xn, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        h ? /* @__PURE__ */ n("span", { className: "mds-photo-retry", children: /* @__PURE__ */ n(te, { label: m("photo.retry"), onPress: o, disabled: r, children: /* @__PURE__ */ n("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ n(Bt, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function Be({ label: e, danger: t, onPress: a }) {
  const { isPressed: r, pressProps: i } = M({ onPress: a }), s = [
    "mds-photo-menu-row",
    t ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n("button", { type: "button", role: "menuitem", className: s, ...i, children: /* @__PURE__ */ n("span", { className: "mds-photo-menu-label mds-type-body-strong", children: e }) });
}
const wo = [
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
], ht = 60, li = 50, ci = [0.4, 0.7, 1, 0.6, 0.35];
function Ao({
  value: e,
  state: t = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: i = !1,
  supported: s = !0,
  className: o,
  id: d,
  style: l,
  ref: c,
  ...f
}) {
  const [u, h] = A(!1), [b, g] = A(0), [k, x] = A(!0), [v, y] = A(void 0), N = F(null), B = ["mds-voice-input", r ? "mds-voice-input--disabled" : "", o].filter(Boolean).join(" "), [S, w] = A("");
  q(() => {
    if (!u) return;
    const P = window.setInterval(() => {
      g((Z) => Z + 1 >= ht ? (h(!1), y(m("voice.endedAtMinute")), w(m("voice.endedAtMinute")), ht) : Z + 1);
    }, 1e3);
    return () => window.clearInterval(P);
  }, [u]), q(() => {
    !u && b > 0 && N.current?.focus();
  }, [u, b]);
  const j = () => {
    g(0), x(!0), y(void 0), h(!0), w(m("voice.started"));
  }, T = () => {
    h(!1), (e === void 0 || e === "") && x(!1), w(m("voice.ended"));
  }, $ = `${Math.floor(b / 60)}:${String(b % 60).padStart(2, "0")}`, C = b >= li;
  return /* @__PURE__ */ p("div", { ref: c, id: d, style: l, className: B, ...f, children: [
    u ? /* @__PURE__ */ p("div", { className: "mds-voice-bar", role: "status", "aria-label": m("voice.recording"), children: [
      /* @__PURE__ */ n("span", { className: "mds-voice-wave", "aria-hidden": "true", children: ci.map((P, Z) => /* @__PURE__ */ n("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": P }, Z)) }),
      /* @__PURE__ */ n("span", { className: "mds-voice-live mds-type-body", children: m("voice.recordingWord") }),
      /* @__PURE__ */ p("span", { className: C ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        $,
        C ? ` ${m("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ n(te, { label: m("voice.stop"), onPress: T, children: /* @__PURE__ */ n(Ta, { size: 24 }) })
    ] }) : /* @__PURE__ */ p("div", { className: "mds-voice-row", children: [
      s ? /* @__PURE__ */ n(te, { label: m("voice.start"), onPress: j, disabled: r || t === "loading", children: /* @__PURE__ */ n(Ha, { size: 24 }) }) : null,
      e !== void 0 || !k || b > 0 ? /* @__PURE__ */ p("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ n(
          Qa,
          {
            label: m("voice.review"),
            value: e ?? "",
            onChange: a,
            disabled: r,
            ref: N
          }
        ),
        /* @__PURE__ */ n(ie, { variant: "primary", onPress: () => {
        }, disabled: e === void 0 || e === "", children: m("voice.send") })
      ] }) : null
    ] }),
    k ? null : /* @__PURE__ */ n("span", { className: "mds-voice-note mds-type-caption", children: m("voice.heardNothing") }),
    v ? /* @__PURE__ */ n("span", { className: "mds-voice-note mds-type-caption", children: v }) : null,
    i ? /* @__PURE__ */ n("span", { className: "mds-voice-note mds-type-caption", children: m("voice.permission") }) : null,
    /* @__PURE__ */ n("span", { className: "mds-visually-hidden", "aria-live": "polite", children: S })
  ] });
}
const So = [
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
], pt = ye("quality.slide-confirm-ratio"), mi = ye("motion.hold-confirm.ms"), ui = ye("motion.press-cancel-px");
function hi() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const pi = { max: 0, direction: "rtl" };
function Po({
  label: e,
  onChange: t,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = F(null), f = F(null), [u, h] = A(0), [b, g] = A(!1), [k, x] = A(!1), [v, y] = A(!1), [N, B] = A(pi), [S, w] = A(!1), j = F({ x: 0, moved: !1 }), T = F(void 0), $ = Q(() => {
    const L = c.current?.getBoundingClientRect(), ae = f.current?.getBoundingClientRect();
    if (!L || !ae || L.width <= ae.width) return N;
    const oe = {
      max: L.width - ae.width,
      direction: window.getComputedStyle(c.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (oe.max !== N.max || oe.direction !== N.direction) && B(oe), oe;
  }, [N]);
  Ge(() => {
    $();
  }), Ge(() => {
    if (typeof ResizeObserver > "u") return;
    const L = new ResizeObserver(() => $());
    return c.current && L.observe(c.current), () => L.disconnect();
  }, [$]);
  const C = r !== "idle", [P, Z] = A(C);
  P !== C && (Z(C), C || (h(0), w(!1))), q(
    () => () => window.clearTimeout(T.current),
    []
  );
  const V = () => {
    window.clearTimeout(T.current), x(!1), y(!1), w(!0), j.current.moved = !0;
    const L = $();
    h(L.max), t?.();
  }, D = () => {
    x(!0), T.current = window.setTimeout(() => {
      V();
    }, mi);
  }, O = () => {
    window.clearTimeout(T.current), x(!1);
  }, G = (L) => {
    a || r !== "idle" || ($(), j.current = { x: L.clientX, moved: !1 }, w(!1), g(!0), L.currentTarget.setPointerCapture?.(L.pointerId), D());
  }, I = (L) => {
    if (!b) return;
    const ae = L.clientX - j.current.x;
    Math.abs(ae) > ui && (j.current.moved = !0, O());
    const oe = N.direction === "rtl" ? -ae : ae, Gt = Math.min(Math.max(oe, 0), N.max);
    h(Gt);
  }, E = (L, ae) => {
    if (!b || (L.currentTarget.releasePointerCapture?.(L.pointerId), g(!1), O(), S)) return;
    const oe = N.max > 0 ? u / N.max : 0;
    ae && oe >= pt ? (h(N.max), V()) : (ae || (j.current.moved = !1), h(0));
  }, W = () => {
    if (j.current.moved) {
      j.current.moved = !1;
      return;
    }
    a || r !== "idle" || b || S || (O(), y(!0));
  }, he = (L) => {
    c.current = L, typeof d == "function" ? d(L) : d && (d.current = L);
  }, H = C || S ? N.max : u, R = N.max > 0 ? H / N.max : 0, se = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    b ? "mds-slide-confirm--dragging" : "",
    k ? "mds-slide-confirm--holding" : "",
    !C && !S && R >= pt && N.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    i
  ].filter(Boolean).join(" "), Pe = {
    transform: `translateX(${(N.direction === "rtl" ? -1 : 1) * H}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: b || hi() ? "none" : "transform var(--mds-motion-standard-ms) var(--mds-motion-standard-ease)"
  };
  return /* @__PURE__ */ p(ne, { children: [
    /* @__PURE__ */ p(
      "button",
      {
        ref: he,
        type: "button",
        id: s,
        style: o,
        className: se,
        disabled: a,
        "aria-disabled": C || void 0,
        "aria-busy": r === "loading" || void 0,
        "aria-label": m("slide.srName", { label: e }),
        onClick: W,
        ...l,
        children: [
          /* @__PURE__ */ n(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - R, 0)) },
              children: e
            }
          ),
          /* @__PURE__ */ p(
            "span",
            {
              ref: f,
              className: "mds-slide-confirm-handle",
              style: Pe,
              onPointerDown: G,
              onPointerMove: I,
              onPointerUp: (L) => E(L, !0),
              onPointerCancel: (L) => E(L, !1),
              children: [
                k ? /* @__PURE__ */ n("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ n("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                r === "loading" ? /* @__PURE__ */ n("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : r === "done" ? /* @__PURE__ */ n("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ n(fe, { size: 24 }) }) : /* @__PURE__ */ n(Qe, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    v ? /* @__PURE__ */ n(
      nt,
      {
        label: e,
        caption: m("slide.confirmCaption"),
        value: m("slide.confirmValue"),
        onPress: V,
        onDismiss: () => y(!1)
      }
    ) : null
  ] });
}
const Bo = [
  "default",
  "idle",
  "dragging",
  "past-confirm-ratio",
  "hold-filling",
  "loading",
  "done",
  "disabled"
];
function pe({
  children: e,
  label: t,
  trailing: a,
  density: r = "regular",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = [
    "mds-surface",
    r === "list" ? "mds-surface--list" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("div", { ref: d, id: s, style: o, className: c, ...l, children: [
    t || a ? /* @__PURE__ */ p("div", { className: "mds-surface-header", children: [
      t ? /* @__PURE__ */ n("h3", { className: "mds-surface-title", children: t }) : null,
      a ? /* @__PURE__ */ n("div", { className: "mds-surface-action", children: a }) : null
    ] }) : null,
    e
  ] });
}
const Ho = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list"
];
function ft({
  label: e,
  caption: t,
  value: a,
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: o = !1,
  optional: d = !1,
  className: l,
  id: c,
  style: f,
  ref: u,
  ...h
}) {
  const b = [
    "mds-field",
    "mds-text-field",
    s === "error" ? "mds-text-field--error" : "",
    o ? "mds-text-field--disabled mds-field--disabled" : "",
    l
  ].filter(Boolean).join(" "), g = c ? `${c}-input` : void 0;
  return /* @__PURE__ */ p("span", { ref: u, id: c, style: f, className: b, ...h, children: [
    /* @__PURE__ */ p("label", { className: "mds-text-field-label mds-type-label", htmlFor: g, children: [
      e,
      d ? /* @__PURE__ */ n("span", { className: "mds-text-field-optional mds-type-caption", children: m("field.optional") }) : null
    ] }),
    /* @__PURE__ */ n(
      "input",
      {
        id: g,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: o,
        placeholder: i,
        "aria-label": c ? void 0 : e,
        "aria-invalid": s === "error" || void 0,
        onChange: (k) => r?.(k.target.value)
      }
    ),
    t ? /* @__PURE__ */ p("span", { className: s === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      s === "error" ? /* @__PURE__ */ n(Je, { size: 14 }) : null,
      t
    ] }) : null
  ] });
}
const Mo = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function _e(e) {
  let t = 0;
  return e.map((a) => {
    const r = Math.max(1, t + 1);
    return t = a.to ?? r, { ...a, from: r };
  });
}
const fi = /\D+/g;
function bi(e) {
  const t = e.replace(fi, "");
  if (!t) return;
  const a = Number.parseInt(t, 10);
  return Number.isFinite(a) ? a : void 0;
}
function To({
  label: e,
  unit: t,
  items: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: c,
  ...f
}) {
  const u = _e(a), [h, b] = A(null), [g, k] = A(!1), [x, v] = A(""), [y, N] = A(""), [B, S] = A(void 0), [w, j] = A(!1), T = F(0), $ = h === "new" || typeof h == "number" && h === u.length - 1, C = h === "new" ? u.length > 0 && u[u.length - 1]?.to !== void 0 ? u[u.length - 1]?.to + 1 : 1 : typeof h == "number" ? u[h]?.from ?? 1 : 1, P = (H) => {
    const R = typeof H == "number" ? u[H] : void 0;
    v(R?.to !== void 0 ? String(R.to) : ""), N(R && R.price !== null && R.price !== void 0 ? String(R.price) : ""), S(void 0), j(!1), k(!1), b(H);
  }, Z = () => {
    b(null), k(!1);
  }, V = m(h === "new" ? "tier.addRow" : "tier.editRow"), D = () => {
    const H = bi(x);
    return H === void 0 ? (S($ ? void 0 : m("tier.errorNeedEnd")), j(y === "" || Number(y) <= 0), { ok: !1 }) : H <= C ? (S(m("tier.errorBelow", { min: C })), j(y === "" || Number(y) <= 0), { ok: !1 }) : y === "" || Number(y) <= 0 ? (S(void 0), j(!0), { ok: !1 }) : (S(void 0), j(!1), { to: H, ok: !0 });
  }, O = () => {
    const { to: H, ok: R } = D();
    if (!R || h === null) return;
    const se = Number(y);
    let Se;
    h === "new" ? (T.current += 1, Se = [
      ...u,
      { value: `tier-${T.current}`, from: 1, to: H, price: se }
    ]) : Se = u.map((Pe, L) => L === h ? { ...Pe, to: H, price: se } : Pe), r?.(_e(Se)), Z();
  }, G = () => {
    if (h === null || h === "new") return;
    const H = u.filter((R, se) => se !== h);
    r?.(_e(H)), Z();
  }, I = (H) => H.to === void 0 ? m("tier.rangeUp", { from: H.from }) : `${m("tier.range", { from: H.from, to: H.to })} ${t}`, E = (H) => {
    const R = H.to === void 0 ? m("tier.srRangeUp", { from: H.from }) : `${m("tier.srRange", { from: H.from, to: H.to })} ${t}`, se = xe(H.price, { texts: U() }).aria;
    return m("tier.srRow", { range: R, price: se });
  }, W = u.length > 0 && u[u.length - 1]?.to === void 0, he = [
    "mds-price-tier",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    s !== "idle" ? `mds-price-tier--${s}` : "",
    i ? "mds-price-tier--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "div",
    {
      ref: c,
      id: d,
      style: l,
      className: he,
      role: "group",
      "aria-label": e,
      "aria-busy": s === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...f,
      children: [
        /* @__PURE__ */ n(an, { hidden: !1, children: s === "loading" ? /* @__PURE__ */ n("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map((H) => /* @__PURE__ */ p("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ n(z, { variant: "body" }),
          /* @__PURE__ */ n(z, { variant: "caption" })
        ] }, H)) }) : u.length === 0 ? /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: i,
            "aria-label": m("tier.addFirst"),
            onClick: () => P("new"),
            children: [
              /* @__PURE__ */ n(He, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ n("span", { className: "mds-price-tier-row-text mds-type-body", children: m("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ n(pe, { children: u.map((H, R) => /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row",
            disabled: i,
            "aria-label": E(H),
            "data-ds-check": R === 0 ? "price-tier-row" : void 0,
            onClick: () => P(R),
            children: [
              /* @__PURE__ */ n("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: I(H) }),
              /* @__PURE__ */ n(we, { value: H.price })
            ]
          },
          H.value
        )) }) }),
        s === "idle" && u.length > 0 && !W ? /* @__PURE__ */ n(
          ie,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: i,
            leading: /* @__PURE__ */ n(He, { size: 20 }),
            onPress: () => P("new"),
            children: m("tier.addRow")
          }
        ) : null,
        h !== null ? /* @__PURE__ */ n(
          K,
          {
            variant: "form",
            label: V,
            headerActions: h !== "new" ? /* @__PURE__ */ n(
              te,
              {
                label: m("tier.deleteRow"),
                onPress: () => k(!0),
                children: /* @__PURE__ */ n(ja, { size: 24 })
              }
            ) : void 0,
            onDismiss: Z,
            children: /* @__PURE__ */ p("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ n(
                tr,
                {
                  label: m("tier.price"),
                  value: y,
                  state: w ? "error" : "idle",
                  onChange: (H) => {
                    N(H), j(!1);
                  }
                }
              ),
              /* @__PURE__ */ n(
                ft,
                {
                  label: m("tier.from"),
                  value: String(C),
                  disabled: !0,
                  inputMode: "numeric"
                }
              ),
              /* @__PURE__ */ n(
                ft,
                {
                  label: m("tier.to"),
                  value: x,
                  state: B ? "error" : "idle",
                  caption: B ?? ($ ? m("tier.upTo") : void 0),
                  inputMode: "numeric",
                  onChange: (H) => {
                    v(H), S(void 0);
                  }
                }
              ),
              /* @__PURE__ */ n(Ie, { label: m("tier.saveRow"), onPress: O })
            ] })
          }
        ) : null,
        g ? /* @__PURE__ */ n(
          nt,
          {
            label: m("tier.confirmTitle"),
            caption: m("tier.confirmCaption"),
            value: m("tier.deleteRow"),
            onPress: G,
            onDismiss: () => k(!1)
          }
        ) : null
      ]
    }
  );
}
const Co = [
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
], gi = "—", ki = 3;
function xi({ item: e }) {
  return e.value === void 0 || e.value === null || e.value === "" ? /* @__PURE__ */ n("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: gi }) : typeof e.value == "string" || typeof e.value == "number" ? /* @__PURE__ */ n("dd", { className: "mds-key-value-value mds-type-body", children: /* @__PURE__ */ n("bdi", { dir: "auto", children: e.value }) }) : /* @__PURE__ */ n("dd", { className: "mds-key-value-value mds-type-body", children: e.value });
}
function jo({
  items: e,
  state: t = "idle",
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const d = [
    "mds-key-value",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    t !== "idle" ? `mds-key-value--${t}` : "",
    a
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "dl",
    {
      ref: s,
      id: r,
      style: i,
      className: d,
      "aria-busy": t === "loading" || void 0,
      "data-ds-check": "key-value-list",
      ...o,
      children: t === "loading" ? Array.from({ length: ki }, (l, c) => /* @__PURE__ */ p("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ n("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ n(z, { variant: "caption" }) }),
        /* @__PURE__ */ n("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ n(z, { variant: "body" }) })
      ] }, c)) : e.map((l, c) => /* @__PURE__ */ p(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": c === 0 ? "key-value-pair" : void 0,
          children: [
            /* @__PURE__ */ n("dt", { className: "mds-key-value-term mds-type-caption", children: l.label }),
            /* @__PURE__ */ n(xi, { item: l })
          ]
        },
        l.label
      ))
    }
  );
}
const Zo = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
], Et = "—", vi = 3;
function Rt(e) {
  return typeof e == "number" ? !0 : xt(e) && e.type === we;
}
function yi(e) {
  const t = e.reduce((r, i) => Math.max(r, i.length), 0), a = [];
  for (let r = 0; r < t; r += 1) {
    let i = !0;
    for (const s of e) {
      const o = s[r];
      if (!(o == null || o === "") && !Rt(o)) {
        i = !1;
        break;
      }
    }
    a.push(i);
  }
  return a;
}
function Ni({ cell: e, numeric: t }) {
  const a = t ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return e == null || e === "" ? /* @__PURE__ */ n("td", { className: `${a} mds-data-table-cell--missing`, children: Et }) : typeof e == "number" ? /* @__PURE__ */ n("td", { className: a, children: /* @__PURE__ */ n("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: e }) }) : typeof e == "string" ? /* @__PURE__ */ n("td", { className: a, children: /* @__PURE__ */ n("bdi", { dir: "auto", className: "mds-data-table-text", children: e }) }) : /* @__PURE__ */ n("td", { className: a, children: e });
}
function $o({
  label: e,
  items: t,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const [l, c] = A(!1), f = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    l ? "mds-data-table--scrolled" : "",
    r
  ].filter(Boolean).join(" "), u = t.length > 0, h = u ? t[0] : [], b = a === "loading" || a === "empty" ? [] : t.slice(1), g = yi(b), k = a === "empty" || a === "idle" && t.length <= 1, x = Math.max(h.length, 3), v = h.length > 0 ? h.length : 1, y = b.length > 0 && b[0].every((N) => Rt(N));
  return /* @__PURE__ */ n(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: f,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "data-table",
      ...d,
      children: /* @__PURE__ */ n(pe, { className: "mds-data-table-surface", children: /* @__PURE__ */ n(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (N) => c(N.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ p("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ n("caption", { className: "mds-visually-hidden", children: e }),
            u ? /* @__PURE__ */ n("thead", { children: /* @__PURE__ */ n("tr", { children: h.map((N) => /* @__PURE__ */ n("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ n("bdi", { dir: "auto", children: String(N) }) }, String(N))) }) }) : null,
            /* @__PURE__ */ n("tbody", { children: a === "loading" ? Array.from({ length: vi }, (N, B) => /* @__PURE__ */ n("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: x }, (S, w) => /* @__PURE__ */ n("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ n(z, { variant: "body" }) }, w)) }, B)) : k ? /* @__PURE__ */ n("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ n(
              "td",
              {
                colSpan: v,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: Et
              }
            ) }) : b.map((N, B) => /* @__PURE__ */ n(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": B === 0 && y ? "data-table-row" : void 0,
                children: N.map((S, w) => /* @__PURE__ */ n(Ni, { cell: S, numeric: g[w] ?? !1 }, w))
              },
              `${B}-${N.map((S) => typeof S == "object" ? "" : String(S)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const Vo = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function wi({
  label: e,
  caption: t,
  selected: a = !1,
  onChange: r,
  children: i,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const f = Ze(), u = [
    "mds-disclosure",
    a ? "mds-disclosure--open" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("div", { ref: l, id: o, style: d, className: u, "data-ds-check": "disclosure", ...c, children: [
    /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        className: "mds-disclosure-head",
        "aria-expanded": a,
        "aria-controls": f,
        onClick: () => r?.(!a),
        children: [
          /* @__PURE__ */ n("span", { className: "mds-disclosure-title mds-type-body-strong", children: e }),
          t ? /* @__PURE__ */ n("span", { className: "mds-disclosure-count", children: t }) : null,
          /* @__PURE__ */ n("span", { className: "mds-disclosure-icon", "aria-hidden": "true", children: /* @__PURE__ */ n(Xe, { size: 20 }) })
        ]
      }
    ),
    a ? /* @__PURE__ */ n("div", { className: "mds-disclosure-content", id: f, children: i }) : null
  ] });
}
const Io = [
  "default",
  "closed",
  "open",
  "open-with-count"
], bt = 5, Ai = 3;
function Ot() {
  return /* @__PURE__ */ n("span", { className: "mds-activity-dot", "aria-hidden": "true" });
}
function gt({ events: e, keyPrefix: t }) {
  const a = [];
  let r;
  for (const i of e)
    a.push(i.day !== void 0 && i.day !== r), r = i.day;
  return /* @__PURE__ */ n(ne, { children: e.map((i, s) => /* @__PURE__ */ p(vt, { children: [
    a[s] ? /* @__PURE__ */ n("li", { className: "mds-activity-day mds-type-label-strong", children: i.day }) : null,
    /* @__PURE__ */ p(
      "li",
      {
        className: "mds-activity-item",
        "data-ds-check": s === 0 && t === "top" ? "activity-item" : void 0,
        children: [
          /* @__PURE__ */ n(Ot, {}),
          /* @__PURE__ */ n("span", { className: "mds-activity-text mds-type-body", children: i.text }),
          /* @__PURE__ */ n("span", { className: "mds-activity-time mds-type-caption", children: i.time })
        ]
      }
    )
  ] }, `${t}-${s}-${i.day ?? ""}`)) });
}
function Fo({
  items: e,
  state: t = "idle",
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const [d, l] = A(!1);
  if (t === "empty" || t === "idle" && e.length === 0)
    return null;
  const c = ["mds-activity-log", a].filter(Boolean).join(" "), f = t === "loading" ? [] : e.slice(0, bt), u = t === "loading" ? [] : e.slice(bt);
  return /* @__PURE__ */ p(
    "ol",
    {
      ref: s,
      id: r,
      style: i,
      className: c,
      "aria-busy": t === "loading" || void 0,
      "data-ds-check": "activity-log",
      ...o,
      children: [
        t === "loading" ? Array.from({ length: Ai }, (h, b) => /* @__PURE__ */ p("li", { className: "mds-activity-item", "aria-hidden": "true", children: [
          /* @__PURE__ */ n(Ot, {}),
          /* @__PURE__ */ n("span", { className: "mds-activity-text", children: /* @__PURE__ */ n(z, { variant: "body" }) }),
          /* @__PURE__ */ n("span", { className: "mds-activity-time", children: /* @__PURE__ */ n(z, { variant: "caption" }) })
        ] }, b)) : /* @__PURE__ */ n(gt, { events: f, keyPrefix: "top" }),
        u.length > 0 ? /* @__PURE__ */ n("li", { className: "mds-activity-more", children: /* @__PURE__ */ n(
          wi,
          {
            label: m("activity.fullLog"),
            caption: String(u.length),
            selected: d,
            onChange: l,
            children: /* @__PURE__ */ n("ol", { className: "mds-activity-log mds-activity-log--rest", children: /* @__PURE__ */ n(gt, { events: u, keyPrefix: "rest" }) })
          }
        ) }) : null
      ]
    }
  );
}
const Lo = [
  "default",
  "idle",
  "loading",
  "empty",
  "day-header",
  "full-log-disclosure"
];
function Si({
  label: e,
  caption: t,
  onPress: a,
  children: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = r == null, { isPressed: f, pressProps: u } = M({ onPress: () => a?.(), disabled: c }), h = !c && a !== void 0, b = ["mds-section", i].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("section", { ref: d, id: s, style: o, className: b, ...l, children: [
    /* @__PURE__ */ p("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ n("h2", { className: "mds-section-title mds-type-title-section", children: e }),
      t !== void 0 ? /* @__PURE__ */ n("span", { className: "mds-section-count", children: t }) : null,
      h ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", f ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...u,
          children: [
            /* @__PURE__ */ n("span", { className: "mds-section-see-all-label", children: m("button.all") }),
            /* @__PURE__ */ n(Qe, { size: 16, className: "mds-section-see-all-icon" })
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
];
function ue(e) {
  return e == null || typeof e == "boolean" ? "" : typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(ue).join(" ") : xt(e) ? ue(e.props.children) : "";
}
function Pi({
  item: e,
  disabled: t,
  onPress: a,
  probe: r
}) {
  const { isPressed: i, pressProps: s } = M({ onPress: () => a?.(e), disabled: t }), o = ["mds-linked-chip", i ? "mds-linked-chip--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "button",
    {
      type: "button",
      role: "link",
      className: o,
      "aria-label": ue(e.label),
      disabled: t,
      "data-ds-exempt": t ? void 0 : "",
      "data-ds-check": r ? "linked-chip" : void 0,
      ...s,
      children: [
        e.leading ? /* @__PURE__ */ n("span", { className: "mds-linked-chip-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ n("span", { className: "mds-linked-chip-label mds-type-label", children: e.label })
      ]
    }
  );
}
function Bi({
  item: e,
  disabled: t,
  onPress: a,
  onLongPress: r
}) {
  const { isPressed: i, pressProps: s } = M({
    onPress: () => a?.(e),
    onLongPress: () => r?.(e),
    disabled: t
  }), o = ["mds-linked-row", i ? "mds-linked-row--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: o,
      "aria-label": ue(e.label),
      "data-ds-exempt": t ? void 0 : "",
      ...s,
      children: [
        e.leading ? /* @__PURE__ */ n("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ n("span", { className: "mds-linked-row-label mds-type-body", children: e.label }),
        e.trailing ? /* @__PURE__ */ n("span", { className: "mds-linked-row-status", children: e.trailing }) : null
      ]
    }
  );
}
function Hi({
  types: e,
  linkable: t,
  linked: a,
  onDismiss: r,
  onLink: i
}) {
  const [s, o] = A(e[0]?.value ?? ""), [d, l] = A(""), c = d.trim().toLowerCase(), f = t.filter((u) => e.length > 0 && s !== "" && u.mode !== void 0 && u.mode !== s ? !1 : c === "" || ue(u.label).toLowerCase().includes(c));
  return /* @__PURE__ */ n(K, { label: m("linked.add"), onDismiss: r, children: /* @__PURE__ */ p("div", { className: "mds-linked-sheet", children: [
    e.length > 0 ? /* @__PURE__ */ n(
      tt,
      {
        leading: e.map((u) => ({ value: u.value, label: u.label })),
        value: s,
        onChange: o,
        label: m("linked.types")
      }
    ) : null,
    t.length >= 6 ? /* @__PURE__ */ n(
      Ct,
      {
        label: m("linked.add"),
        placeholder: m("search.in", { area: m("linked.section") }),
        value: d,
        onChange: l
      }
    ) : null,
    f.length === 0 ? /* @__PURE__ */ n("p", { className: "mds-linked-empty mds-type-body", children: m("linked.nothing") }) : /* @__PURE__ */ n("div", { className: "mds-linked-candidates", role: "list", "aria-label": m("linked.add"), children: f.map((u) => /* @__PURE__ */ n(vt, { children: /* @__PURE__ */ n(
      Mi,
      {
        item: u,
        linked: a.some((h) => h.value === u.value),
        onPick: () => i(u)
      }
    ) }, u.value)) })
  ] }) });
}
function Mi({
  item: e,
  linked: t,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = M({ onPress: a }), s = [
    "mds-linked-row",
    "mds-linked-candidate",
    r ? "mds-linked-row--pressed" : "",
    t ? "mds-linked-candidate--linked" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: s,
      "aria-label": ue(e.label),
      "aria-disabled": t || void 0,
      "data-ds-exempt": t ? void 0 : "",
      ...i,
      children: [
        e.leading ? /* @__PURE__ */ n("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ n("span", { className: "mds-linked-row-label mds-type-body", children: e.label }),
        t ? /* @__PURE__ */ n("span", { className: "mds-linked-candidate-mark mds-type-caption", children: m("linked.linked") }) : null
      ]
    }
  );
}
function Ti({
  item: e,
  onDismiss: t,
  onUnlink: a
}) {
  return /* @__PURE__ */ n(K, { label: ue(e.label), onDismiss: t, children: /* @__PURE__ */ n("div", { className: "mds-linked-menu", role: "menu", "aria-label": m("linked.unlink"), children: /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      role: "menuitem",
      className: "mds-linked-menu-row mds-type-body",
      onClick: a,
      children: m("linked.unlink")
    }
  ) }) });
}
function Eo({
  items: e,
  size: t = "sm",
  types: a = [],
  linkable: r = [],
  onPress: i,
  onChange: s,
  disabled: o,
  className: d,
  id: l,
  style: c,
  ref: f,
  ...u
}) {
  const [h, b] = A(!1), [g, k] = A(null);
  if (t === "sm" && e.length === 0)
    return null;
  const x = [
    "mds-linked",
    /* Full literals (not a template) so the registry knows both roots. */
    t === "md" ? "mds-linked--md" : "mds-linked--sm",
    d
  ].filter(Boolean).join(" ");
  return t === "sm" ? /* @__PURE__ */ n(
    "div",
    {
      ref: f,
      id: l,
      style: c,
      className: x,
      "data-ds-check": "linked-objects",
      ...u,
      children: /* @__PURE__ */ n("div", { className: "mds-linked-scroll", role: "list", "aria-label": m("linked.section"), children: e.map((v, y) => /* @__PURE__ */ n(
        Pi,
        {
          item: v,
          disabled: o,
          onPress: i,
          probe: y === 0
        },
        v.value
      )) })
    }
  ) : /* @__PURE__ */ p(
    "div",
    {
      ref: f,
      id: l,
      style: c,
      className: x,
      "data-ds-check": "linked-objects",
      ...u,
      children: [
        e.length > 0 ? /* @__PURE__ */ n(Si, { label: m("linked.section"), caption: e.length, children: /* @__PURE__ */ n(pe, { children: e.map((v) => /* @__PURE__ */ n(
          Bi,
          {
            item: v,
            disabled: o,
            onPress: i,
            onLongPress: k
          },
          v.value
        )) }) }) : null,
        /* @__PURE__ */ n("div", { className: "mds-linked-add", children: /* @__PURE__ */ n(
          ie,
          {
            variant: "secondary",
            size: "sm",
            leading: /* @__PURE__ */ n(Ga, { size: 20 }),
            disabled: o,
            "data-ds-exempt": o ? void 0 : "",
            onPress: () => b(!0),
            children: m("linked.add")
          }
        ) }),
        h ? /* @__PURE__ */ n(
          Hi,
          {
            types: a,
            linkable: r,
            linked: e,
            onDismiss: () => b(!1),
            onLink: (v) => {
              b(!1), s?.([...e, v]);
            }
          }
        ) : null,
        g ? /* @__PURE__ */ n(
          Ti,
          {
            item: g,
            onDismiss: () => k(null),
            onUnlink: () => {
              k(null), s?.(e.filter((v) => v.value !== g.value));
            }
          }
        ) : null
      ]
    }
  );
}
const Ro = [
  "default",
  "idle",
  "empty",
  "chips-row",
  "section-rows",
  "link-sheet",
  "actions-menu"
], Ci = {
  offline: Ht,
  locked: Mt,
  info: Kn
};
function ji({
  tone: e,
  label: t,
  trailing: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const l = Ci[e];
  return /* @__PURE__ */ p(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-inline-banner", `mds-inline-banner--${e}`, r].filter(Boolean).join(" "),
      role: "status",
      ...d,
      children: [
        /* @__PURE__ */ n(l, {}),
        /* @__PURE__ */ n("span", { className: "mds-inline-banner-text", children: t }),
        a ? /* @__PURE__ */ n("span", { className: "mds-inline-banner-action", children: a }) : null
      ]
    }
  );
}
const Oo = ["offline", "locked", "info", "withAction"];
function Zi({
  label: e,
  caption: t,
  leading: a,
  onRetry: r,
  state: i = "idle",
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const f = ["mds-error", s].filter(Boolean).join(" ");
  return t !== void 0 ? /* @__PURE__ */ n(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: f,
      "data-ds-check": "error-state",
      ...c,
      children: /* @__PURE__ */ n(
        ji,
        {
          tone: "locked",
          label: `${m("errorState.updateFailed")} · ${t}`,
          trailing: r ? /* @__PURE__ */ n(
            ie,
            {
              variant: "text",
              size: "sm",
              loading: i === "loading",
              "data-ds-exempt": i === "loading" ? void 0 : "",
              onPress: r,
              children: m("errorState.retry")
            }
          ) : void 0
        }
      )
    }
  ) : /* @__PURE__ */ p(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: f,
      role: "status",
      "aria-live": "polite",
      "data-ds-check": "error-state",
      ...c,
      children: [
        /* @__PURE__ */ n("span", { className: "mds-error-icon", "aria-hidden": "true", children: a ?? /* @__PURE__ */ n(Ht, { size: 24 }) }),
        /* @__PURE__ */ n("p", { className: "mds-error-sentence", children: e ?? m("errorState.offline") }),
        r ? /* @__PURE__ */ n("div", { className: "mds-error-action", children: /* @__PURE__ */ n(
          ie,
          {
            variant: "secondary",
            leading: /* @__PURE__ */ n(Bt, { size: 20 }),
            loading: i === "loading",
            onPress: r,
            children: m("errorState.retry")
          }
        ) }) : null
      ]
    }
  );
}
const zo = [
  "default",
  "standalone",
  "with-previous-data",
  "retrying",
  "icon-danger",
  "no-retry"
];
function $i({
  label: e,
  leading: t,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  return /* @__PURE__ */ p(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-permission", a].filter(Boolean).join(" "),
      "data-ds-check": "permission-notice",
      ...o,
      children: [
        /* @__PURE__ */ n("span", { className: "mds-permission-icon", "aria-hidden": "true", children: t ?? /* @__PURE__ */ n(Mt, { size: 20 }) }),
        /* @__PURE__ */ n("p", { className: "mds-permission-sentence", children: e ?? m("permissionNotice.sentence") })
      ]
    }
  );
}
const _o = [
  "default",
  "inSurface"
];
function Go({
  label: e,
  leading: t,
  value: a,
  trailing: r,
  state: i = "idle",
  onRetry: s,
  headerActions: o,
  onDismiss: d,
  children: l,
  className: c,
  id: f,
  style: u,
  ref: h,
  ...b
}) {
  const g = F(null);
  q(() => {
    if (i !== "idle") return;
    const v = g.current;
    if (!v || typeof document > "u" || typeof v.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const B = document.activeElement?.querySelector(".mds-entity-mark");
    if (!B || B === v) return;
    const S = B.getBoundingClientRect(), w = v.getBoundingClientRect();
    if (S.width < 1 || S.height < 1 || w.width < 1 || w.height < 1) return;
    const j = S.left + S.width / 2 - (w.left + w.width / 2), T = S.top + S.height / 2 - (w.top + w.height / 2), $ = S.width / w.width, C = S.height / w.height;
    if (Math.abs(j) < 1 && Math.abs(T) < 1 && Math.abs($ - 1) < 0.02) return;
    const P = getComputedStyle(document.documentElement), Z = parseFloat(P.getPropertyValue("--mds-motion-emphasized-ms")) || 360, V = P.getPropertyValue("--mds-motion-emphasized-ease").trim() || "ease";
    v.animate(
      [
        { transform: `translate(${j}px, ${T}px) scale(${$}, ${C})` },
        { transform: "translate(0, 0) scale(1, 1)" }
      ],
      { duration: Z, easing: V, fill: "backwards" }
    );
  }, [i]);
  const k = ["mds-object-sheet", c].filter(Boolean).join(" ");
  return i === "error" ? /* @__PURE__ */ n(
    K,
    {
      label: e,
      onDismiss: d,
      className: k,
      id: f,
      style: u,
      ref: h,
      "data-ds-check": "object-sheet",
      ...b,
      children: /* @__PURE__ */ n(Zi, { onRetry: s })
    }
  ) : i === "loading" ? /* @__PURE__ */ p(
    K,
    {
      label: e,
      onDismiss: d,
      className: k,
      id: f,
      style: u,
      ref: h,
      "data-ds-check": "object-sheet",
      ...b,
      children: [
        /* @__PURE__ */ p("div", { className: "mds-object-header mds-object-header--loading", "aria-busy": "true", children: [
          /* @__PURE__ */ n(z, { variant: "mark" }),
          /* @__PURE__ */ p("div", { className: "mds-object-header-main", children: [
            /* @__PURE__ */ n(z, { variant: "body" }),
            /* @__PURE__ */ n(z, { variant: "caption" })
          ] })
        ] }),
        /* @__PURE__ */ n(pe, { "aria-busy": "true", children: /* @__PURE__ */ p("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ n(z, { variant: "body" }),
          /* @__PURE__ */ n(z, { variant: "body" }),
          /* @__PURE__ */ n(z, { variant: "caption" })
        ] }) }),
        /* @__PURE__ */ n(pe, { "aria-busy": "true", children: /* @__PURE__ */ p("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ n(z, { variant: "body" }),
          /* @__PURE__ */ n(z, { variant: "caption" })
        ] }) })
      ]
    }
  ) : /* @__PURE__ */ n(
    K,
    {
      label: e,
      header: /* @__PURE__ */ p("div", { className: "mds-object-header", children: [
        /* @__PURE__ */ n("span", { className: "mds-object-header-mark", ref: g, children: t }),
        /* @__PURE__ */ n("h2", { className: "mds-object-header-title mds-type-title-section", children: e }),
        /* @__PURE__ */ p("div", { className: "mds-object-header-meta", children: [
          a,
          r
        ] })
      ] }),
      headerActions: o,
      onDismiss: d,
      className: k,
      id: f,
      style: u,
      ref: h,
      "data-ds-check": "object-sheet",
      ...b,
      children: i === "locked" ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        /* @__PURE__ */ n(pe, { children: /* @__PURE__ */ n($i, {}) })
      ) : l
    }
  );
}
const Yo = [
  "default",
  "loading",
  "error",
  "locked",
  "with-track",
  "with-actions"
];
function qo({
  size: e = "md",
  state: t = "loading",
  onRetry: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const l = [
    "mds-google-slot",
    e === "sm" ? "mds-google-slot--sm" : "mds-google-slot--md",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: l,
      "data-ds-check": "google-slot",
      "aria-busy": t === "busy" || t === "loading" ? "true" : void 0,
      ...d,
      children: [
        /* @__PURE__ */ p("div", { className: "mds-google-slot-box", children: [
          /* @__PURE__ */ n("div", { className: "mds-google-slot-container", children: t === "loading" ? /* @__PURE__ */ n(
            "span",
            {
              className: "mds-google-slot-skeleton",
              "aria-hidden": "true",
              "data-ds-check": "google-slot-skeleton"
            }
          ) : null }),
          t === "busy" ? (
            /* §1.25-4: the transparent layer over the button that blocks
               the second press while the request runs (criterion 3). */
            /* @__PURE__ */ n("span", { className: "mds-google-slot-guard", "aria-hidden": "true" })
          ) : null
        ] }),
        t === "error" ? (
          /* §1.25-4/7: the failure line — announced immediately. With
             onRetry the line itself carries the retry (the press rides
             the plain click — Google's own button owns the gesture
             contract above). */
          a ? /* @__PURE__ */ p("button", { type: "button", className: "mds-google-slot-error mds-google-slot-error--button", role: "alert", onClick: a, children: [
            /* @__PURE__ */ n(Ye, { size: 16 }),
            /* @__PURE__ */ n("span", { children: m("googleSlot.error") })
          ] }) : /* @__PURE__ */ p("p", { className: "mds-google-slot-error", role: "alert", children: [
            /* @__PURE__ */ n(Ye, { size: 16 }),
            /* @__PURE__ */ n("span", { children: m("googleSlot.error") })
          ] })
        ) : null
      ]
    }
  );
}
const Uo = [
  "default",
  "loading",
  "busy",
  "error",
  "bar-mode"
];
function Wo({
  leading: e,
  value: t,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const f = (u) => {
    const h = t.includes(u) ? t.filter((b) => b !== u) : [...t, u];
    a(h);
  };
  return /* @__PURE__ */ n(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: ["mds-filter-chips", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      ...c,
      children: e.map((u) => /* @__PURE__ */ n(
        Vi,
        {
          chip: u,
          selected: t.includes(u.value),
          disabled: r || u.disabled === !0,
          onToggle: f
        },
        u.value
      ))
    }
  );
}
function Vi({
  chip: e,
  selected: t,
  disabled: a,
  onToggle: r
}) {
  const { isPressed: i, pressProps: s } = M({ onPress: () => r(e.value), disabled: a }), o = [
    "mds-filter-chip",
    t ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "button",
    {
      type: "button",
      className: o,
      "aria-pressed": t === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        t ? /* @__PURE__ */ n(fe, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ n("span", { className: "mds-filter-chip-label", children: e.label })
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
function Qo({ children: e, className: t, id: a, style: r, ref: i, ...s }) {
  return /* @__PURE__ */ n(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: ["mds-well", t].filter(Boolean).join(" "),
      ...s,
      children: e
    }
  );
}
const Xo = [
  "default",
  "inSurface"
], je = 80, zt = de.size["dot-signal"] / 2, Ii = de.border["signal-line"], be = zt + Ii / 2;
function Fi(e, t) {
  const a = e.length, r = Math.min(...e), s = Math.max(...e) - r, o = (c) => a === 1 ? je - be : be + c / (a - 1) * (je - 2 * be), d = (c) => s === 0 ? t / 2 : be + (1 - (c - r) / s) * (t - 2 * be);
  return { points: e.map((c, f) => `${o(f).toFixed(2)},${d(c).toFixed(2)}`).join(" "), endX: o(a - 1), endY: d(e[a - 1]) };
}
function _t({
  values: e,
  lineClassName: t,
  dotClassName: a,
  hidden: r = !1,
  height: i,
  fullWidth: s = !1
}) {
  const o = i ?? de.size["sparkline-height"], d = !r && e.length >= 1 ? Fi(e, o) : null;
  return /* @__PURE__ */ p(
    "svg",
    {
      viewBox: `0 0 ${je} ${o}`,
      width: s ? "100%" : je,
      height: o,
      preserveAspectRatio: s ? "none" : void 0,
      focusable: "false",
      children: [
        d && e.length >= 2 ? /* @__PURE__ */ n(
          "polyline",
          {
            className: t,
            points: d.points,
            vectorEffect: s ? "non-scaling-stroke" : void 0
          }
        ) : null,
        d ? s ? (
          /* The stretched dot: a zero-length path with a round cap and a
             non-scaling stroke keeps its token diameter and its circle shape
             under any preserveAspectRatio="none" stretch. */
          /* @__PURE__ */ n(
            "path",
            {
              className: a,
              d: `M ${d.endX.toFixed(2)} ${d.endY.toFixed(2)} L ${d.endX.toFixed(2)} ${d.endY.toFixed(2)}`,
              strokeWidth: de.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ n("circle", { className: a, cx: d.endX, cy: d.endY, r: zt }) : null
      ]
    }
  );
}
function Jo({
  leading: e,
  label: t,
  state: a = !1,
  caption: r,
  value: i,
  trailing: s,
  draft: o,
  tone: d = "start",
  onPress: l,
  disabled: c = !1,
  className: f,
  id: u,
  style: h,
  ref: b,
  ...g
}) {
  const { isPressed: k, pressProps: x } = M({ onPress: () => l?.(), disabled: c }), { hidden: v } = le(), y = o !== void 0, N = i != null && typeof i != "string", B = i === void 0 ? U().missingGlyph : N ? i : v && y ? U().hiddenGlyph : i, S = [
    "mds-tile",
    `mds-tile--${d}`,
    k ? "mds-tile--pressed" : "",
    c ? "mds-tile--disabled" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "button",
    {
      ref: b,
      id: u,
      style: h,
      type: "button",
      className: S,
      disabled: c,
      "data-ds-exempt": c ? void 0 : "",
      ...x,
      ...g,
      children: [
        /* @__PURE__ */ p("span", { className: "mds-tile-header", children: [
          e ? /* @__PURE__ */ n("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: e }) : null,
          /* @__PURE__ */ n("span", { className: "mds-tile-header-label mds-type-label", children: t }),
          a ? /* @__PURE__ */ n("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ p("span", { className: "mds-tile-content", children: [
          o ? /* @__PURE__ */ n("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ n(
            _t,
            {
              values: o,
              hidden: v,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          /* @__PURE__ */ n("span", { className: "mds-tile-value", children: N ? B : /* @__PURE__ */ n("bdi", { dir: "ltr", children: B }) }),
          s ? /* @__PURE__ */ n("span", { className: "mds-tile-line mds-type-caption", children: s }) : null
        ] })
      ]
    }
  );
}
const ed = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function Li(e) {
  const t = e.indexOf(".");
  return t === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, t), cents: e.slice(t) };
}
function Di({ value: e }) {
  const { hidden: t } = le(), r = e === void 0 ? U().missingGlyph : t ? U().hiddenGlyph : null, { whole: i, cents: s } = Li(e ?? U().missingGlyph), d = (e ?? "").length > 9 ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero";
  return /* @__PURE__ */ n("span", { className: `mds-hero-value ${d}`, children: /* @__PURE__ */ n("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ n("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ p(ne, { children: [
    /* @__PURE__ */ n("span", { className: "mds-hero-value-whole", children: i }),
    s ? /* @__PURE__ */ n("span", { className: "mds-hero-value-cents", children: s }) : null
  ] }) }) });
}
function Ei({ values: e }) {
  const { hidden: t } = le();
  return /* @__PURE__ */ n("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ n(
    _t,
    {
      values: e,
      hidden: t,
      height: de.size["hero-sparkline-height"],
      fullWidth: !0,
      lineClassName: "mds-hero-sparkline-line",
      dotClassName: "mds-hero-sparkline-dot"
    }
  ) });
}
function td({
  label: e,
  value: t,
  trailing: a,
  direction: r,
  debt: i,
  draft: s,
  onDismiss: o,
  onChange: d,
  className: l,
  id: c,
  style: f,
  ref: u,
  ...h
}) {
  const { isPressed: b, pressProps: g } = M({ onPress: () => o?.() }), { hidden: k } = le(), x = k && t !== void 0, v = ["mds-hero-surface", l].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("section", { ref: u, id: c, style: f, className: v, ...h, children: [
    /* @__PURE__ */ p("header", { className: "mds-hero-header", children: [
      /* @__PURE__ */ n("span", { className: "mds-hero-label", children: e }),
      /* @__PURE__ */ n(Wa, { className: "mds-hero-toggle", onChange: d })
    ] }),
    /* @__PURE__ */ p("p", { className: "mds-hero-amount", children: [
      /* @__PURE__ */ p("span", { className: "mds-hero-visual", "aria-hidden": x || void 0, children: [
        /* @__PURE__ */ n(Di, { value: t }),
        a && t !== void 0 ? /* @__PURE__ */ n("span", { className: "mds-hero-unit", children: a }) : null
      ] }, x ? "hidden" : "shown"),
      x ? /* @__PURE__ */ n("span", { className: "mds-visually-hidden", children: U().hidden }) : null
    ] }),
    r || i ? (
      /* 1.7 ت2.3: ONE line — the diff, then « · », then the source link
          at the line's end (they used to be two stacked lines with the
          source under the sparkline). */
      /* @__PURE__ */ p("p", { className: "mds-hero-line", children: [
        r ? /* @__PURE__ */ n("span", { className: "mds-hero-diff", children: r }) : null,
        r && i ? /* @__PURE__ */ n("span", { className: "mds-hero-line-sep", "aria-hidden": "true", children: "·" }) : null,
        i ? /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: ["mds-hero-source", b ? "mds-hero-source--pressed" : ""].filter(Boolean).join(" "),
            "data-ds-exempt": "",
            ...g,
            children: i
          }
        ) : null
      ] })
    ) : null,
    s ? /* @__PURE__ */ n(Ei, { values: s }) : null
  ] });
}
const nd = [
  "default",
  "withCents",
  "missing",
  "longNumber",
  "noDiff",
  "withSparkline"
];
function ad({
  leading: e,
  tone: t,
  label: a,
  caption: r,
  value: i,
  state: s,
  href: o,
  children: d,
  onPress: l,
  disabled: c = !1,
  className: f,
  id: u,
  style: h,
  ref: b,
  ...g
}) {
  const { isPressed: k, pressProps: x } = M({ onPress: () => l?.(), disabled: c }), v = l !== void 0 || o !== void 0, y = d != null, N = o ? "a" : v ? "button" : "div", B = [
    "mds-object-card",
    k ? "mds-object-card--pressed" : "",
    c ? "mds-object-card--disabled" : "",
    y ? "mds-object-card--with-action" : "",
    v ? "" : "mds-object-card--passive",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("div", { ref: b, id: u, style: h, className: ["mds-object-card-wrap", c ? "mds-object-card-wrap--disabled" : "", f].filter(Boolean).join(" "), ...g, children: [
    /* @__PURE__ */ p(
      N,
      {
        className: B,
        href: o,
        type: N === "button" ? "button" : void 0,
        disabled: N === "button" ? c : void 0,
        ...v ? x : {},
        children: [
          /* @__PURE__ */ p("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ n(Fe, { size: "lg", tone: t, value: typeof e == "string" ? e : a, children: typeof e == "string" ? void 0 : e }),
            s ? /* @__PURE__ */ n("span", { className: "mds-object-card-state", children: s }) : null
          ] }),
          /* @__PURE__ */ p("span", { className: "mds-object-card-body", children: [
            /* @__PURE__ */ n("span", { className: "mds-object-card-title", children: a }),
            r ? /* @__PURE__ */ n("span", { className: "mds-object-card-caption mds-type-caption", children: r }) : null,
            i !== void 0 ? /* @__PURE__ */ n("span", { className: "mds-object-card-value mds-type-amount-row", children: typeof i == "string" ? /* @__PURE__ */ n("bdi", { dir: "ltr", children: i }) : (
              /* A Money node renders itself (its own isolation, sign,
                 unit and hidden-amounts behaviour) — never re-wrapped. */
              i
            ) }) : null
          ] })
        ]
      }
    ),
    y ? /* @__PURE__ */ n("span", { className: "mds-object-card-action", children: d }) : null
  ] });
}
const rd = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function Ri(e) {
  const t = e.indexOf(".");
  return t === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, t), cents: e.slice(t) };
}
function Oi({
  label: e,
  size: t = "lg",
  value: a,
  trailing: r,
  direction: i,
  debt: s,
  onDismiss: o,
  loading: d = !1,
  className: l,
  id: c,
  style: f,
  ref: u,
  ...h
}) {
  const { isPressed: b, pressProps: g } = M({ onPress: () => o?.() }), { hidden: k } = le(), x = k && a !== void 0 && a !== null && !d, { whole: v, cents: y } = Ri(x ? "—" : a ?? "—"), N = ["mds-metric", l].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("div", { ref: u, id: c, style: f, className: N, ...h, children: [
    /* @__PURE__ */ n("span", { className: "mds-metric-label mds-type-label", children: e }),
    /* @__PURE__ */ n("p", { className: "mds-metric-amount", children: d ? /* @__PURE__ */ n("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : x ? /* @__PURE__ */ p(ne, { children: [
      /* @__PURE__ */ p(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero mds-metric-value--hidden",
            t === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          "data-ds-check": "amount-hidden",
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ n("bdi", { dir: "ltr", children: /* @__PURE__ */ n("span", { className: "mds-metric-value-whole", children: U().hiddenGlyph }) }),
            r ? /* @__PURE__ */ n("span", { className: "mds-metric-unit", children: r }) : null
          ]
        }
      ),
      /* @__PURE__ */ n("span", { className: "mds-visually-hidden", children: U().hidden })
    ] }) : /* @__PURE__ */ p(ne, { children: [
      /* @__PURE__ */ n(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            t === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          children: /* @__PURE__ */ p("bdi", { dir: "ltr", children: [
            /* @__PURE__ */ n("span", { className: "mds-metric-value-whole", children: v }),
            y ? /* @__PURE__ */ n("span", { className: "mds-metric-value-cents", children: y }) : null
          ] })
        }
      ),
      r ? /* @__PURE__ */ n("span", { className: "mds-metric-unit", children: r }) : null
    ] }) }),
    i && !d ? /* @__PURE__ */ n("p", { className: "mds-metric-diff", children: i }) : null,
    s && !d ? /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        className: ["mds-metric-source", b ? "mds-metric-source--pressed" : ""].filter(Boolean).join(" "),
        "data-ds-exempt": "",
        ...g,
        children: s
      }
    ) : null
  ] });
}
const id = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function sd({ size: e, ...t }) {
  return /* @__PURE__ */ n(Oi, { ...t, size: "sm", className: ["mds-metric-small", t.className].filter(Boolean).join(" ") });
}
const od = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function dd({
  selected: e = !1,
  onPress: t,
  onLongPress: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const { isPressed: l, pressProps: c } = M({ onPress: t, onLongPress: a }), f = m(e ? "sr.askUnread" : "sr.ask"), u = ["mds-ask-button", l ? "mds-ask-button--pressed" : "", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "button",
    {
      ref: o,
      id: i,
      style: s,
      type: "button",
      className: u,
      "aria-label": f,
      ...d,
      ...c,
      children: [
        /* @__PURE__ */ n(hn, { size: 28 }),
        e ? /* @__PURE__ */ n("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const ld = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "longPressRecording"
];
function cd({
  value: e = 0,
  label: t,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const { isPressed: l, pressProps: c } = M({ onPress: a }), f = Nt(e, yt.unread), u = t ?? (e > 0 ? m("sr.notificationsCount", { counted: f }) : m("sr.notifications")), h = [
    "mds-notifications-button",
    l ? "mds-notifications-button--pressed" : "",
    e > 0 ? "mds-notifications-button--unread" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "button",
    {
      ref: o,
      id: i,
      style: s,
      type: "button",
      className: h,
      "aria-label": u,
      ...d,
      ...c,
      children: [
        /* @__PURE__ */ n(vn, {}),
        e > 0 ? /* @__PURE__ */ n("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const md = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
];
function ud({
  label: e,
  caption: t,
  locked: a = !1,
  onPress: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const { isPressed: c, pressProps: f } = M({ onPress: r }), u = [
    "mds-project-switcher",
    c ? "mds-project-switcher--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "button",
    {
      ref: d,
      id: s,
      style: o,
      type: "button",
      className: u,
      ...l,
      ...f,
      children: [
        /* @__PURE__ */ n(Fe, { size: "sm", variant: "canvas", value: e }),
        /* @__PURE__ */ p("span", { className: "mds-project-switcher-text", children: [
          /* @__PURE__ */ n("span", { className: "mds-project-switcher-name mds-type-body-strong", children: e }),
          t ? /* @__PURE__ */ n("span", { className: "mds-project-switcher-role", children: t }) : null
        ] }),
        a ? null : /* @__PURE__ */ n(Xe, { className: "mds-project-switcher-caret" })
      ]
    }
  );
}
const hd = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret"
];
function pd({
  leading: e,
  trailing: t,
  caption: a = !1,
  label: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  children: l,
  ...c
}) {
  const f = [
    "mds-context-bar",
    a ? "mds-context-bar--scrolled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: f,
      role: "banner",
      "aria-label": r,
      ...c,
      children: [
        /* @__PURE__ */ n("div", { className: "mds-context-bar-start", children: e ?? l }),
        /* @__PURE__ */ n("div", { className: "mds-context-bar-end", children: t })
      ]
    }
  );
}
const fd = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled"
];
function bd({
  label: e,
  selected: t = !1,
  leading: a,
  onPress: r,
  className: i,
  ref: s,
  ...o
}) {
  const { isPressed: d, pressProps: l } = M({ onPress: r }), c = [
    "mds-tab",
    t ? "mds-tab--active" : "",
    d ? "mds-tab--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
    "button",
    {
      ref: s,
      type: "button",
      role: "tab",
      className: c,
      "aria-selected": t,
      "aria-current": t ? "page" : void 0,
      tabIndex: t ? 0 : -1,
      ...o,
      ...l,
      children: [
        a ? /* @__PURE__ */ n("span", { className: "mds-tab-icon", "aria-hidden": "true", children: a }) : null,
        /* @__PURE__ */ n("span", { className: "mds-tab-label", children: e })
      ]
    }
  );
}
function gd({
  children: e,
  value: t,
  onChange: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const l = qt.toArray(e), c = l.some(
    (u) => u && typeof u == "object" && "props" in u && u.props.selected !== void 0
  ), f = t ?? 0;
  return /* @__PURE__ */ n(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-tab-bar", r].filter(Boolean).join(" "),
      role: "tablist",
      ...d,
      children: l.map((u, h) => {
        if (u && typeof u == "object" && "props" in u) {
          const b = u.props, g = c ? b.selected === !0 : h === f;
          return {
            ...u,
            props: { ...b, selected: g, onPress: () => {
              b.onPress?.(), a?.(h);
            } }
          };
        }
        return u;
      })
    }
  );
}
const kd = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function xd({
  label: e,
  leading: t,
  caption: a = !1,
  trailing: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = [
    "mds-page-header",
    a && t ? "mds-page-header--collapsed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("header", { ref: d, id: s, style: o, className: c, ...l, children: [
    t,
    /* @__PURE__ */ n("h1", { className: "mds-page-header-title", children: e }),
    r ? /* @__PURE__ */ n("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const vd = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], zi = {
  draft: m("saveState.draft"),
  sending: m("saveState.sending"),
  saved: m("saveState.saved"),
  failed: m("saveState.failed")
};
function yd({
  saveState: e,
  className: t,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const o = St(e === "sending"), d = [
    "mds-save-state",
    `mds-save-state--${e}`,
    e === "sending" && !o ? "mds-save-state--pending-delay" : "",
    t
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ p(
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
        e === "draft" ? /* @__PURE__ */ n(Gn, { size: 14 }) : e === "saved" ? /* @__PURE__ */ n("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ n(Pt, { size: 14 }) }) : e === "failed" ? /* @__PURE__ */ n(Je, { size: 14 }) : null,
        /* @__PURE__ */ n("span", { className: "mds-save-state-text", children: zi[e] }),
        e === "saved" ? /* @__PURE__ */ n("span", { className: "mds-visually-hidden", children: m("sr.saveSaved") }) : null,
        e === "failed" ? /* @__PURE__ */ n("span", { className: "mds-visually-hidden", children: m("sr.saveFailed") }) : null
      ]
    }
  );
}
const Nd = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function wd({
  label: e,
  trailing: t,
  onDismiss: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const l = F(null), c = F(0), f = F(0), u = t ? 5e3 : 3e3;
  q(() => (c.current = u, f.current = Date.now(), l.current = window.setTimeout(() => a?.(), u), () => {
    l.current && window.clearTimeout(l.current), l.current = null;
  }), [e, u]);
  const h = () => {
    l.current && (window.clearTimeout(l.current), l.current = null, c.current -= Date.now() - f.current);
  }, b = () => {
    l.current || (f.current = Date.now(), l.current = window.setTimeout(() => a?.(), Math.max(0, c.current)));
  };
  return /* @__PURE__ */ p(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-toast", r].filter(Boolean).join(" "),
      role: "status",
      onFocus: h,
      onBlur: b,
      ...d,
      children: [
        /* @__PURE__ */ n("span", { className: "mds-toast-text", children: e }),
        t ? /* @__PURE__ */ n("span", { className: "mds-toast-action", children: t }) : null
      ]
    }
  );
}
const Ad = ["default", "withAction", "focusedPaused"];
export {
  Ie as ActionBar,
  Js as ActionBarStates,
  Fo as ActivityLog,
  Lo as ActivityLogStates,
  tr as AmountField,
  _s as AmountFieldStates,
  Gs as AmountKeypad,
  Ys as AmountKeypadStates,
  an as AmountVisibilityProvider,
  Wa as AmountVisibilityToggle,
  Vs as AmountVisibilityToggleStates,
  An as AmountsHiddenIcon,
  Nn as AmountsShownIcon,
  fs as AppointmentIcon,
  dd as AskButton,
  ld as AskButtonStates,
  hn as AskSymbolIcon,
  Pn as BackIcon,
  ka as BackspaceIcon,
  ie as Button,
  Xs as ButtonStates,
  Tt as CalendarIcon,
  Pa as CameraIcon,
  Ps as ChartIcon,
  Is as Checkbox,
  Fs as CheckboxStates,
  Ne as ClearIcon,
  Aa as ClockIcon,
  Tn as CloseIcon,
  nt as ConfirmSheet,
  vo as ConfirmSheetStates,
  pd as ContextBar,
  fd as ContextBarStates,
  ra as DangerIcon,
  $o as DataTable,
  Vo as DataTableStates,
  ao as DatePicker,
  ro as DatePickerStates,
  io as DateQuickChips,
  so as DateQuickChipsStates,
  ms as DebtIcon,
  ss as DeltaDownIcon,
  is as DeltaUpIcon,
  wi as Disclosure,
  Io as DisclosureStates,
  Gn as DraftIcon,
  co as DurationPicker,
  mo as DurationPickerStates,
  Rr as EmptyState,
  uo as EmptyStateStates,
  ea as EntityApprovedIcon,
  Fe as EntityMark,
  ho as EntityMarkStates,
  na as EntityPendingIcon,
  Zi as ErrorState,
  zo as ErrorStatesStates,
  Xe as ExpandIcon,
  Ye as FieldErrorIcon,
  Ms as FileIcon,
  Wo as FilterChips,
  Ko as FilterChipsStates,
  Qe as ForwardIcon,
  ds as FundBankIcon,
  os as FundCashIcon,
  ko as FundPicker,
  xo as FundPickerStates,
  ls as FundWalletIcon,
  qo as GoogleSignInSlot,
  Uo as GoogleSignInSlotStates,
  td as HeroSurface,
  nd as HeroSurfaceStates,
  te as IconButton,
  Ks as IconButtonStates,
  Kn as InfoIcon,
  ji as InlineBanner,
  Oo as InlineBannerStates,
  hs as JobFailedIcon,
  jo as KeyValueList,
  Zo as KeyValueListStates,
  rn as LONG_PRESS_MS,
  Qi as LayersProvider,
  Ga as LinkIcon,
  Eo as LinkedObjects,
  Ro as LinkedObjectsStates,
  Mt as LockedIcon,
  ws as MapPinIcon,
  Oi as Metric,
  sd as MetricSmall,
  od as MetricSmallStates,
  id as MetricStates,
  Ha as MicIcon,
  ya as MinusIcon,
  we as Money,
  $s as MoneyStates,
  mr as MonthGrid,
  Qs as MonthGridStates,
  Ft as MonthSheet,
  Xn as MoreIcon,
  xs as MovementInIcon,
  vs as MovementOutIcon,
  qs as MovementTypeControl,
  Us as MovementTypeControlStates,
  as as NavDeliveryIcon,
  ts as NavFinanceIcon,
  rs as NavMarketIcon,
  ns as NavOrdersIcon,
  es as NavTodayIcon,
  Ts as NoteIcon,
  cd as NotificationsButton,
  md as NotificationsButtonStates,
  vn as NotificationsIcon,
  ad as ObjectCard,
  rd as ObjectCardStates,
  Dt as ObjectRow,
  po as ObjectRowStates,
  Go as ObjectSheet,
  Yo as ObjectSheetStates,
  Ht as OfflineIcon,
  ps as OrderIcon,
  xd as PageHeader,
  vd as PageHeaderStates,
  bo as PartyPicker,
  go as PartyPickerStates,
  js as PauseIcon,
  xr as PeriodSwitcher,
  no as PeriodSwitcherStates,
  $i as PermissionNotice,
  _o as PermissionNoticeStates,
  ys as PhoneIcon,
  No as PhotoUploader,
  wo as PhotoUploaderStates,
  He as PlusIcon,
  To as PriceTierBuilder,
  Co as PriceTierBuilderStates,
  bs as PriceTierIcon,
  ud as ProjectSwitcher,
  hd as ProjectSwitcherStates,
  ir as QuantityStepper,
  Ws as QuantityStepperStates,
  us as QuoteIcon,
  Zs as RTL_FLIP_ICONS,
  Ls as Radio,
  Ds as RadioStates,
  ks as ReportIcon,
  Bt as RetryIcon,
  gs as ReviewIcon,
  yd as SaveState,
  Nd as SaveStateStates,
  Ct as SearchField,
  Os as SearchFieldStates,
  Zn as SearchIcon,
  Si as Section,
  Do as SectionStates,
  tt as SegmentedControl,
  eo as SegmentedControlStates,
  fe as SelectedIcon,
  As as SendIcon,
  K as Sheet,
  to as SheetStates,
  z as Skeleton,
  fo as SkeletonStates,
  Po as SlideToConfirm,
  Bo as SlideToConfirmStates,
  Cs as SlidersIcon,
  ni as StatusBadge,
  yo as StatusBadgeStates,
  Ta as StopIcon,
  pe as Surface,
  Ho as SurfaceStates,
  gd as TabBar,
  kd as TabBarStates,
  bd as TabBarTab,
  Ss as TableIcon,
  Qa as TextArea,
  zs as TextAreaStates,
  ft as TextField,
  Mo as TextFieldStates,
  Jo as Tile,
  ed as TileStates,
  oo as TimePicker,
  lo as TimePickerStates,
  wd as Toast,
  Ad as ToastStates,
  Es as Toggle,
  Rs as ToggleStates,
  Pt as ToneDoneIcon,
  zn as ToneInfoIcon,
  Je as ToneProblemIcon,
  En as ToneWaitingIcon,
  cs as TransferIcon,
  ja as TrashIcon,
  Ao as VoiceInput,
  So as VoiceInputStates,
  Qo as Well,
  Xo as WellStates,
  Ns as WhatsappIcon,
  Bs as ZoomInIcon,
  Hs as ZoomOutIcon,
  Ut as ar,
  lr as currentPeriod,
  ee as dateKey,
  et as daysInMonth,
  Y as epochDays,
  _ as formatDateParts,
  Ue as formatDuration,
  xe as formatMoney,
  $t as formatPeriod,
  Wi as formatTime12,
  Lt as formatTimeValue,
  me as fromEpochDays,
  U as getMoneyTexts,
  ye as getToken,
  cr as isSamePeriod,
  dr as monthEndOf,
  Zt as monthStartOf,
  er as normalizeAmount,
  Ve as normalizePeriod,
  Ui as overriddenText,
  Yi as overrideTexts,
  re as parseDateParts,
  Me as periodEnd,
  Nt as pluralAr,
  yt as pluralNouns,
  qi as resetTextOverrides,
  Ae as startOfToday,
  st as stepPeriod,
  m as t,
  de as tokens,
  le as useAmountVisibility,
  Ki as useCountUp,
  Ji as useOpenSheetCount,
  St as usePendingDelay,
  M as usePress,
  Xi as useSheetLayer,
  dn as useVisualViewport,
  jt as weekStartOf
};
