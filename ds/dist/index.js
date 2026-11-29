import { jsx as t, jsxs as h, Fragment as ne } from "react/jsx-runtime";
import { useMemo as ge, useContext as Ke, createContext as xt, useState as A, useRef as F, useCallback as Q, useEffect as q, useReducer as Yt, useId as $e, useLayoutEffect as Ye, isValidElement as vt, Fragment as yt, Children as qt } from "react";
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
  let n = de;
  for (const a of e.split("."))
    n = n[a];
  return n;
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
let Ve = {};
function qr(e) {
  Ve = { ...e };
}
function Ur() {
  Ve = {};
}
function Wr(e) {
  return Ve[e];
}
function m(e, n) {
  let a = Ve[e] ?? Ut[e].text;
  if (n)
    for (const [i, r] of Object.entries(n))
      a = a.replaceAll(`{${i}}`, String(r));
  return a;
}
const Nt = {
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
function wt(e, n) {
  switch (Wt.select(e)) {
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
const Kt = "ص", Qt = "م";
function it(e) {
  return `${e < 10 ? "0" : ""}${e}`;
}
function Xt(e) {
  return e instanceof Date ? { h: e.getHours(), m: e.getMinutes() } : e;
}
function Kr(e) {
  const { h: n, m: a } = Xt(e), i = n < 12 ? Kt : Qt, r = n % 12 === 0 ? 12 : n % 12;
  return `${it(r)}:${it(a)} ${i}`;
}
const De = "−", Jt = "+", ke = 3;
function en(e) {
  const n = String(e).trim(), a = n.startsWith("-"), i = a ? n.slice(1) : n, [r = "0", s = ""] = i.split("."), o = r.replace(/[^0-9]/g, "") || "0", d = (s + "000").slice(0, ke), l = BigInt(o) * 10n ** BigInt(ke) + BigInt(d || "0");
  return { negative: a, fils: l };
}
function tn(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function nn(e) {
  const n = 10n ** BigInt(ke), a = e / n, i = e % n;
  return {
    int: tn(a.toString()),
    frac: i === 0n ? "" : `.${i.toString().padStart(ke, "0")}`
  };
}
function Ee(e, n) {
  const a = 10n ** BigInt(ke), i = e / a, r = e % a;
  let s = `${i.toString()} ${n.dinar}`;
  return r !== 0n && (s += ` ${n.and}${r.toString()} ${n.fils}`), s;
}
function xe(e, n) {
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
    const p = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", b = p ? `${p} ${a.hiddenGlyph} ${a.unit}` : `${a.hiddenGlyph} ${a.unit}`;
    return {
      missing: !1,
      hidden: !0,
      debt: n.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: a.unit,
      debtWord: p,
      display: b,
      aria: a.hidden
    };
  }
  const { negative: r, fils: s } = en(e), o = nn(s), d = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", l = d ? "" : n.flow === "in" ? Jt : n.flow === "out" ? De : n.flow === "transfer" ? "" : r ? De : "", c = `${l}${o.int}${o.frac}`, f = d ? `${d} ${c} ${a.unit}` : `${c} ${a.unit}`;
  let u;
  return d ? u = `${d} ${Ee(s, a)}` : l === De ? u = `${a.minus} ${Ee(s, a)}` : u = Ee(s, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: l,
    int: o.int,
    frac: o.frac,
    unit: a.unit,
    debtWord: d,
    display: f,
    aria: u
  };
}
const At = xt({ hidden: !1 });
function an({ children: e, hidden: n = !1 }) {
  const a = ge(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ t(At.Provider, { value: a, children: e });
}
function le() {
  const { hidden: e } = Ke(At);
  return { hidden: e, visible: !e };
}
const rn = 500, sn = ye("motion.press-cancel-px");
function M(e = {}) {
  const { onPress: n, onLongPress: a, disabled: i } = e, [r, s] = A(!1), o = F(null), d = F(null), l = F(!1), c = Q(() => {
    d.current !== null && (clearTimeout(d.current), d.current = null);
  }, []), f = Q(() => {
    c(), o.current = null, l.current = !1, s(!1);
  }, [c]), u = Q(
    (g) => {
      if (!i && !(g.pointerType === "mouse" && g.button !== 0)) {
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
    [i, a]
  ), p = Q(
    (g) => {
      if (!r || o.current === null) return;
      const k = g.clientX - o.current.x, x = g.clientY - o.current.y;
      Math.hypot(k, x) > sn && f();
    },
    [r, f]
  ), b = Q(
    (g) => {
      if (!r) return;
      const k = l.current;
      f(), !k && !i && n?.();
    },
    [r, i, n, f]
  );
  return {
    isPressed: r,
    pressProps: {
      onPointerDown: u,
      onPointerMove: p,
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
} : St(window.visualViewport);
function St(e) {
  const n = e.height, a = e.offsetTop, i = Math.max(0, window.innerHeight - n - a);
  return { height: n, offsetTop: a, scale: e.scale, keyboardHeight: i };
}
function dn() {
  const [e, n] = A(on);
  return q(() => {
    const a = window.visualViewport;
    if (!a) return;
    const i = () => n(St(a));
    return i(), a.addEventListener("resize", i), a.addEventListener("scroll", i), window.addEventListener("resize", i), window.addEventListener("orientationchange", i), () => {
      a.removeEventListener("resize", i), a.removeEventListener("scroll", i), window.removeEventListener("resize", i), window.removeEventListener("orientationchange", i);
    };
  }, []), e;
}
function Pt(e) {
  const [n, a] = A(!1);
  return q(() => {
    if (!e) return;
    const i = window.setTimeout(() => a(!0), de.motion["pending-delay"]);
    return () => {
      window.clearTimeout(i), a(!1);
    };
  }, [e]), e && n;
}
function ln(e) {
  return 1 - Math.pow(1 - e, 3);
}
function cn() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Qr(e, n, a) {
  const [i, r] = A(() => a ? e : n), s = F(0), o = cn();
  return q(() => {
    if (o || !a || e === n) {
      const u = requestAnimationFrame(() => r(n));
      return () => cancelAnimationFrame(u);
    }
    const l = performance.now(), c = de.motion.count.ms, f = (u) => {
      const p = Math.min(1, (u - l) / c);
      r(e + (n - e) * ln(p)), p < 1 && (s.current = requestAnimationFrame(f));
    };
    return s.current = requestAnimationFrame(f), () => cancelAnimationFrame(s.current);
  }, [a, e, n, o]), q(() => () => cancelAnimationFrame(s.current), []), a && !o && e !== n && i !== n ? i : n;
}
const Qe = xt({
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
function Xr({ children: e }) {
  const [n, a] = Yt(mn, []), i = Q((o) => a({ type: "register", id: o }), []), r = Q((o) => a({ type: "unregister", id: o }), []), s = ge(
    () => ({ sheetIds: n, registerSheet: i, unregisterSheet: r }),
    [n, i, r]
  );
  return /* @__PURE__ */ t(Qe.Provider, { value: s, children: e });
}
function Jr() {
  const { sheetIds: e, registerSheet: n, unregisterSheet: a } = Ke(Qe), i = $e();
  Ye(() => (n(i), () => a(i)), [i, n, a]);
  const r = e.indexOf(i) + 1 || e.length + 1, s = Math.min(r, 2), o = r === e.length;
  return {
    level: s,
    overLimit: r > 2,
    sheetZ: s === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: s === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: o
  };
}
function es() {
  const { sheetIds: e } = Ke(Qe);
  return e.length;
}
const un = /* @__PURE__ */ h("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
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
function ts({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: pn[n]
    }
  );
}
const fn = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
};
function ns({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: fn[n]
    }
  );
}
const bn = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function as({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: bn[n]
    }
  );
}
const gn = {
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function is({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: gn[n]
    }
  );
}
const kn = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
};
function rs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: kn[n]
    }
  );
}
const xn = {
  regular: /* @__PURE__ */ t("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function vn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: xn[n]
    }
  );
}
const yn = {
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function Nn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: yn[n]
    }
  );
}
const wn = {
  regular: /* @__PURE__ */ t("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function An({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: wn[n]
    }
  );
}
const Sn = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function Pn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Sn[n]
    }
  );
}
const Bn = {
  bold: /* @__PURE__ */ t("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function Xe({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...i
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
      ...i,
      children: Bn[n]
    }
  );
}
const Hn = {
  bold: /* @__PURE__ */ t("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" })
};
function Je({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...i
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
      ...i,
      children: Hn[n]
    }
  );
}
const Mn = {
  regular: /* @__PURE__ */ t("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Tn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Mn[n]
    }
  );
}
const Cn = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function fe({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...i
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
      ...i,
      children: Cn[n]
    }
  );
}
const jn = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function Zn({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: jn[n]
    }
  );
}
const $n = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Ne({
  size: e = 20,
  weight: n = "fill",
  className: a,
  ...i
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
      ...i,
      children: $n[n]
    }
  );
}
const Vn = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function qe({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...i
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
      ...i,
      children: Vn[n]
    }
  );
}
const In = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function ss({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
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
      ...i,
      children: In[n]
    }
  );
}
const Fn = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function os({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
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
      ...i,
      children: Fn[n]
    }
  );
}
const Ln = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Bt({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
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
      ...i,
      children: Ln[n]
    }
  );
}
const Dn = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function En({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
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
      ...i,
      children: Dn[n]
    }
  );
}
const Rn = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function et({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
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
      ...i,
      children: Rn[n]
    }
  );
}
const On = {
  bold: /* @__PURE__ */ t("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function zn({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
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
      ...i,
      children: On[n]
    }
  );
}
const _n = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function Gn({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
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
      ...i,
      children: _n[n]
    }
  );
}
const Yn = {
  regular: /* @__PURE__ */ t("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function Ht({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Yn[n]
    }
  );
}
const qn = {
  regular: /* @__PURE__ */ t("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function Mt({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: qn[n]
    }
  );
}
const Un = {
  regular: /* @__PURE__ */ t("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function He({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Un[n]
    }
  );
}
const Wn = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function Kn({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Wn[n]
    }
  );
}
const Qn = {
  regular: /* @__PURE__ */ t("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function Xn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Qn[n]
    }
  );
}
const Jn = {
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function ea({
  size: e = 14,
  weight: n = "fill",
  className: a,
  ...i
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
      ...i,
      children: Jn[n]
    }
  );
}
const ta = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function na({
  size: e = 14,
  weight: n = "fill",
  className: a,
  ...i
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
      ...i,
      children: ta[n]
    }
  );
}
const aa = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function ia({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: aa[n]
    }
  );
}
const ra = {
  regular: /* @__PURE__ */ t("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function ds({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: ra[n]
    }
  );
}
const sa = {
  regular: /* @__PURE__ */ t("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function ls({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: sa[n]
    }
  );
}
const oa = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function cs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: oa[n]
    }
  );
}
const da = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function ms({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: da[n]
    }
  );
}
const la = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function us({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: la[n]
    }
  );
}
const ca = {
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function hs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: ca[n]
    }
  );
}
const ma = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function ps({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: ma[n]
    }
  );
}
const ua = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function fs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: ua[n]
    }
  );
}
const ha = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function bs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: ha[n]
    }
  );
}
const pa = {
  regular: /* @__PURE__ */ t("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function gs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: pa[n]
    }
  );
}
const fa = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function ks({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: fa[n]
    }
  );
}
const ba = {
  regular: /* @__PURE__ */ t("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" })
};
function xs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: ba[n]
    }
  );
}
const ga = {
  regular: /* @__PURE__ */ t("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
};
function ka({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: ga[n]
    }
  );
}
const xa = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" })
};
function Me({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: xa[n]
    }
  );
}
const va = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function ya({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: va[n]
    }
  );
}
const Na = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Tt({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Na[n]
    }
  );
}
const wa = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function Aa({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: wa[n]
    }
  );
}
const Sa = {
  regular: /* @__PURE__ */ t("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function Pa({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Sa[n]
    }
  );
}
const Ba = {
  regular: /* @__PURE__ */ t("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function Ha({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Ba[n]
    }
  );
}
const Ma = {
  regular: /* @__PURE__ */ t("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function Ta({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Ma[n]
    }
  );
}
const Ca = {
  regular: /* @__PURE__ */ t("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function ja({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Ca[n]
    }
  );
}
const Za = {
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function vs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Za[n]
    }
  );
}
const $a = {
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function ys({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: $a[n]
    }
  );
}
const Va = {
  regular: /* @__PURE__ */ t("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function Ns({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Va[n]
    }
  );
}
const Ia = {
  regular: /* @__PURE__ */ t("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function ws({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Ia[n]
    }
  );
}
const Fa = {
  regular: /* @__PURE__ */ t("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function As({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Fa[n]
    }
  );
}
const La = {
  regular: /* @__PURE__ */ t("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
};
function Ss({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: La[n]
    }
  );
}
const Da = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function Ps({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Da[n]
    }
  );
}
const Ea = {
  regular: /* @__PURE__ */ t("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
};
function Bs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Ea[n]
    }
  );
}
const Ra = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Hs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Ra[n]
    }
  );
}
const Oa = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Ms({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Oa[n]
    }
  );
}
const za = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function Ts({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: za[n]
    }
  );
}
const _a = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function Ga({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: _a[n]
    }
  );
}
const Ya = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function Cs({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: Ya[n]
    }
  );
}
const qa = {
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function js({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...i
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
      ...i,
      children: qa[n]
    }
  );
}
const Ua = {
  bold: /* @__PURE__ */ t("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function Zs({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...i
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
      ...i,
      children: Ua[n]
    }
  );
}
const $s = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send"];
function we({
  value: e,
  flow: n,
  debt: a,
  size: i = "md",
  state: r = "idle",
  disabled: s = !1,
  className: o,
  id: d,
  style: l,
  ref: c,
  ...f
}) {
  const { hidden: u } = le(), p = u && e !== null && e !== void 0, b = xe(e, { flow: n, debt: a, hidden: p, texts: U() }), g = ["mds-money", `mds-money--${i}`, i === "lg" ? "mds-number-lg" : "", s ? "mds-money--disabled" : "", o].filter(Boolean).join(" ");
  return r === "loading" ? /* @__PURE__ */ t("span", { ref: c, id: d, style: l, className: g, "aria-busy": "true", ...f, children: /* @__PURE__ */ t("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) }) : /* @__PURE__ */ h("span", { ref: c, id: d, style: l, className: g, ...f, children: [
    /* @__PURE__ */ h("span", { className: "mds-money-visual", "aria-hidden": "true", children: [
      b.debtWord ? /* @__PURE__ */ t("span", { className: "mds-money-debt", children: b.debtWord }) : null,
      b.missing ? /* @__PURE__ */ t("span", { className: "mds-money-missing", children: U().missingGlyph }) : /* @__PURE__ */ h(ne, { children: [
        /* @__PURE__ */ t("bdi", { className: "mds-money-value", dir: "ltr", children: b.hidden ? U().hiddenGlyph : /* @__PURE__ */ h(ne, { children: [
          /* @__PURE__ */ h("span", { className: "mds-money-integer", children: [
            b.sign,
            b.int
          ] }),
          b.frac ? /* @__PURE__ */ t("span", { className: "mds-money-fraction", children: b.frac }) : null
        ] }) }),
        /* @__PURE__ */ t("span", { className: "mds-money-unit", children: b.unit })
      ] })
    ] }, p ? "hidden" : "shown"),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: b.aria })
  ] });
}
const Vs = [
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
  disabled: n = !1,
  density: a = "regular",
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const { hidden: l, visible: c } = le(), f = l ? An : Nn, u = m(l ? "button.showAmounts" : "button.hideAmounts"), p = [
    "mds-amount-visibility-toggle",
    a === "large" ? "mds-amount-visibility-toggle--large" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: o,
      id: r,
      style: s,
      ...d,
      type: "button",
      className: p,
      "aria-label": u,
      disabled: n,
      onClick: () => e?.(!c),
      children: /* @__PURE__ */ t(f, { size: 24 })
    }
  );
}
const Is = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function Fs({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: i,
  disabled: r = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: c,
  "aria-label": f,
  ...u
}) {
  const p = [
    // .mds-control-row (base.css): the shared row-plain anatomy; the box
    // aligns to the FIRST text line, so the alignment overrides to start.
    "mds-control-row",
    "mds-checkbox",
    a ? "mds-checkbox--selected" : "",
    r ? "mds-checkbox--disabled" : "",
    s === "error" ? "mds-checkbox--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("label", { ref: c, id: d, style: l, className: p, ...u, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: r,
        onChange: (b) => i?.(b.target.checked),
        "aria-label": f,
        "aria-invalid": s === "error" || void 0
      }
    ),
    /* @__PURE__ */ t("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ t(fe, { size: 14 }) }),
    /* @__PURE__ */ h("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-checkbox-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    s === "error" ? /* @__PURE__ */ t("span", { className: "mds-checkbox-error mds-type-caption", children: m("checkbox.tickThis") }) : null
  ] });
}
const Ls = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function Ds({
  label: e,
  items: n,
  value: a,
  onChange: i,
  disabled: r = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: c,
  ...f
}) {
  const u = $e(), p = [
    "mds-radio",
    r ? "mds-radio--disabled" : "",
    s === "error" ? "mds-radio--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { ref: c, id: d, style: l, className: p, ...f, children: [
    /* @__PURE__ */ t("span", { className: "mds-radio-label mds-type-label", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": e, children: n.map((b) => {
      const g = b.value === a;
      return /* @__PURE__ */ h("label", { className: "mds-control-row mds-radio-row", children: [
        /* @__PURE__ */ t(
          "input",
          {
            type: "radio",
            className: "mds-radio-input mds-sr-input",
            name: u,
            checked: g,
            disabled: r || b.disabled,
            onChange: () => i?.(b.value)
          }
        ),
        /* @__PURE__ */ t("span", { className: "mds-radio-circle", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-radio-dot" }) }),
        /* @__PURE__ */ h("span", { className: "mds-radio-text mds-control-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-radio-row-label mds-type-body", children: b.label }),
          b.caption ? /* @__PURE__ */ t("span", { className: "mds-radio-caption mds-type-caption", children: b.caption }) : null
        ] })
      ] }, b.value);
    }) }),
    s === "error" ? /* @__PURE__ */ t("span", { className: "mds-radio-error mds-type-caption", children: m("radio.choose").replace("{label}", e) }) : null
  ] });
}
const Es = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function Rs({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: i,
  disabled: r = !1,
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
    r ? "mds-toggle--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("label", { ref: l, id: o, style: d, className: f, ...c, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-toggle-input mds-sr-input",
        role: "switch",
        checked: a,
        disabled: r,
        onChange: (u) => i?.(u.target.checked),
        "aria-checked": a
      }
    ),
    /* @__PURE__ */ h("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-toggle-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-toggle-caption mds-type-caption", children: n }) : null
    ] }),
    /* @__PURE__ */ t("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-toggle-track", children: /* @__PURE__ */ t("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ t(fe, { size: 14 }) }) }) })
  ] });
}
const Os = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function Ct({
  label: e,
  placeholder: n,
  value: a = "",
  onChange: i,
  disabled: r = !1,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const f = a.length > 0, u = [
    "mds-search-field",
    r ? "mds-search-field--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { ref: l, id: o, style: d, className: u, ...c, children: [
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
        disabled: r,
        enterKeyHint: "search",
        onChange: (p) => i?.(p.target.value)
      }
    ),
    f ? /* @__PURE__ */ t(
      Ka,
      {
        onClear: () => {
          i?.("");
        }
      }
    ) : null
  ] });
}
function Ka({ onClear: e }) {
  const { isPressed: n, pressProps: a } = M({ onPress: e });
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": m("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ t(Ne, { size: 20 })
    }
  );
}
const zs = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function Qa({
  label: e,
  caption: n,
  value: a = "",
  onChange: i,
  placeholder: r,
  state: s = "idle",
  disabled: o = !1,
  optional: d = !1,
  className: l,
  id: c,
  style: f,
  ref: u,
  ...p
}) {
  const b = $e(), g = ge(() => `${b}-error`, [b]), k = [
    "mds-field",
    "mds-text-area",
    s === "error" ? "mds-text-area--error" : "",
    o ? "mds-text-area--disabled mds-field--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { id: c, style: f, className: k, ...p, children: [
    /* @__PURE__ */ h("label", { className: "mds-text-area-label mds-type-label", htmlFor: c ?? b, children: [
      e,
      d ? /* @__PURE__ */ t("span", { className: "mds-text-area-optional mds-type-caption", children: m("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "textarea",
      {
        ref: u,
        id: c ?? b,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: o,
        placeholder: r,
        "aria-multiline": "true",
        "aria-invalid": s === "error" || void 0,
        "aria-describedby": s === "error" ? g : void 0,
        enterKeyHint: "enter",
        onChange: (x) => i?.(x.target.value),
        onInput: (x) => {
          const v = x.currentTarget;
          v.style.height = "auto", v.style.height = `${v.scrollHeight}px`;
        }
      }
    ),
    s === "error" ? /* @__PURE__ */ h("span", { id: g, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ t(qe, { size: 16 }),
      /* @__PURE__ */ t("span", { children: n })
    ] }) : n ? /* @__PURE__ */ t("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ t("span", { children: n }) }) : null
  ] });
}
const _s = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
], rt = 1632, Xa = 1641, Ja = 1643;
function ei(e) {
  let n = "", a = !1;
  for (const r of e) {
    const s = r.codePointAt(0);
    if (s >= rt && s <= Xa) {
      const o = String(s - rt);
      n = i(n, o);
      continue;
    }
    if (r >= "0" && r <= "9") {
      n = i(n, r);
      continue;
    }
    if ((s === Ja || r === "." || r === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function i(r, s) {
    return r.includes(".") && r.length - r.indexOf(".") - 1 >= 3 || r === "0" && s === "0" ? r : r === "0" ? s : r + s;
  }
}
function ti({
  label: e,
  caption: n,
  value: a = "",
  onChange: i,
  disabled: r = !1,
  state: s = "idle",
  draft: o = !1,
  className: d,
  id: l,
  style: c,
  ref: f,
  useSystemKeyboard: u = !0,
  ...p
}) {
  const [b, g] = A(!1), k = [
    "mds-amount-field",
    r ? "mds-amount-field--disabled" : "",
    s === "error" ? "mds-amount-field--error" : "",
    o ? "mds-amount-field--draft" : "",
    d
  ].filter(Boolean).join(" "), x = b || a === "" ? a : xe(a, { texts: U() }).int + (a.includes(".") ? xe(a, { texts: U() }).frac : "");
  return /* @__PURE__ */ h("div", { id: l, style: c, className: k, ...p, children: [
    /* @__PURE__ */ t("span", { className: "mds-amount-field-label mds-type-label", children: e }),
    /* @__PURE__ */ h("div", { className: "mds-amount-field-box", children: [
      /* @__PURE__ */ t(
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
          disabled: r,
          "aria-label": e,
          "aria-invalid": s === "error" || void 0,
          onFocus: () => g(!0),
          onBlur: () => g(!1),
          "data-long": x.length > 13 ? "true" : void 0,
          onChange: (v) => i?.(ei(v.target.value))
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-amount-field-unit", children: U().unit })
    ] }),
    s === "error" && n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const Gs = [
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
function J({ value: e, label: n, style: a, disabled: i, onPress: r }) {
  const { isPressed: s, pressProps: o } = M({ onPress: r, disabled: i }), d = [
    "mds-keypad-key",
    "mds-keypad-key--glyph",
    s ? "mds-keypad-key--pressed" : "",
    i ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: d,
      style: a,
      "aria-label": m(n),
      "aria-disabled": i || void 0,
      disabled: i,
      ...o,
      children: /* @__PURE__ */ t("span", { className: "mds-keypad-key-label mds-number-lg", children: e })
    }
  );
}
function ni({ style: e, disabled: n, onPress: a, onLongPress: i }) {
  const { isPressed: r, pressProps: s } = M({ onPress: a, onLongPress: i, disabled: n }), o = [
    "mds-keypad-key",
    "mds-keypad-key--backspace",
    r ? "mds-keypad-key--pressed" : "",
    n ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: o,
      style: e,
      "aria-label": m("keypad.srBackspace"),
      "aria-disabled": n || void 0,
      disabled: n,
      ...s,
      children: /* @__PURE__ */ t(ka, { size: 24 })
    }
  );
}
function Ys({
  value: e = "",
  onChange: n,
  onLongPress: a,
  disabled: i = !1,
  className: r,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = e.includes("."), f = c ? (e.split(".")[1] ?? "").length : 0, u = c && f >= 3, p = ["mds-keypad", i ? "mds-keypad--disabled" : "", r].filter(Boolean).join(" "), b = (g) => i || g === "." && c || g !== "." && u;
  return /* @__PURE__ */ h(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: p,
      dir: "ltr",
      role: "group",
      "aria-label": m("keypad.srGroup"),
      "data-value": e,
      ...l,
      children: [
        /* @__PURE__ */ t(J, { value: "1", label: X[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: b("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ t(J, { value: "2", label: X[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: b("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ t(J, { value: "3", label: X[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: b("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ t(
          ni,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: i,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ t(J, { value: "4", label: X[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: b("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ t(J, { value: "5", label: X[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: b("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ t(J, { value: "6", label: X[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: b("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ t(J, { value: "7", label: X[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: b("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ t(J, { value: "8", label: X[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: b("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ t(J, { value: "9", label: X[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: b("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ t(J, { value: ".", label: X["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: b("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ t(J, { value: "0", label: X[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: b("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ t(J, { value: "000", label: X["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: b("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const qs = [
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
function Us({
  value: e,
  onChange: n,
  disabled: a = !1,
  state: i = "idle",
  className: r,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = [
    "mds-movement-type",
    i === "error" ? "mds-movement-type--error" : "",
    r
  ].filter(Boolean).join(" "), f = (u, p) => {
    const b = u === void 0 ? -1 : ce.findIndex((g) => g.value === u);
    return ce[(b + p + ce.length) % ce.length] ?? ce[0];
  };
  return /* @__PURE__ */ h(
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
        /* @__PURE__ */ t("div", { className: "mds-segmented", children: ce.map((u) => /* @__PURE__ */ t(
          ai,
          {
            segment: u,
            selected: u.value === e,
            disabled: a,
            onChange: n,
            walk: f
          },
          u.value
        )) }),
        i === "error" ? /* @__PURE__ */ t("span", { className: "mds-movement-type-error mds-type-caption", children: m("movementType.choose") }) : null
      ]
    }
  );
}
function ai({
  segment: e,
  selected: n,
  disabled: a,
  onChange: i,
  walk: r
}) {
  const { isPressed: s, pressProps: o } = M({ onPress: () => i?.(e.value), disabled: a }), d = [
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
      "aria-label": m(e.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (l) => {
        const c = l.key === "ArrowLeft" || l.key === "ArrowDown" ? 1 : l.key === "ArrowRight" || l.key === "ArrowUp" ? -1 : 0;
        if (c === 0) return;
        l.preventDefault();
        const f = r(e.value, c);
        i?.(f.value);
        const u = l.currentTarget.parentElement;
        (u ? Array.from(u.querySelectorAll('[role="radio"]')) : [])[ce.findIndex((b) => b.value === f.value)]?.focus();
      },
      ...o,
      children: /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: m(e.word) })
    }
  );
}
const Ws = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
], ii = ye("motion.response-max-ms");
function ri({
  label: e,
  value: n,
  onChange: a,
  min: i = 0,
  max: r,
  step: s = 1,
  disabled: o = !1,
  className: d,
  id: l,
  style: c,
  ref: f,
  ...u
}) {
  const p = n ?? i, b = o || p <= i, g = o || r !== void 0 && p >= r, [k, x] = A(null), v = k ?? String(p), y = F(null), N = F(() => {
  }), B = F(n), S = Q(() => {
    y.current !== null && (clearInterval(y.current), y.current = null);
  }, []), w = Q(
    ($) => {
      x(null);
      const C = (B.current ?? i) + $ * s;
      C < i || r !== void 0 && C > r || a?.(C);
    },
    [i, r, s, a]
  );
  q(() => {
    N.current = w, B.current = n;
  });
  const j = Q(($) => {
    S(), N.current($), y.current = setInterval(() => N.current($), ii);
  }, [S]);
  q(() => S, [S]);
  const T = ["mds-quantity-stepper", o ? "mds-quantity-stepper--disabled" : "", d].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      ref: f,
      id: l,
      style: c,
      className: T,
      dir: "ltr",
      role: "group",
      "aria-label": e,
      "data-value": p,
      ...u,
      children: [
        /* @__PURE__ */ t(
          st,
          {
            icon: /* @__PURE__ */ t(ya, { size: 20 }),
            name: m("quantity.decrease"),
            disabled: b,
            step: () => w(-1),
            startRepeat: () => j(-1),
            stopRepeat: S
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
            disabled: o,
            onFocus: () => x(String(p)),
            onChange: ($) => {
              const C = $.currentTarget.value;
              x(C);
              const P = Number.parseInt(C, 10);
              Number.isFinite(P) && P >= i && (r === void 0 || P <= r) && a?.(P);
            },
            onBlur: () => {
              const $ = Number.parseInt(k ?? "", 10), C = Number.isFinite($) ? Math.min(Math.max($, i), r ?? Number.MAX_SAFE_INTEGER) : p, P = Math.round(C / s) * s, Z = Math.min(Math.max(P, i), r ?? Number.MAX_SAFE_INTEGER);
              Z !== p && a?.(Z), x(null);
            }
          }
        ),
        /* @__PURE__ */ t(
          st,
          {
            icon: /* @__PURE__ */ t(Me, { size: 20 }),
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
function st({
  icon: e,
  name: n,
  disabled: a,
  step: i,
  startRepeat: r,
  stopRepeat: s
}) {
  const { isPressed: o, pressProps: d } = M({
    onPress: i,
    onLongPress: r,
    disabled: a
  }), l = [
    "mds-quantity-stepper-button",
    o ? "mds-quantity-stepper-button--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: l,
      "aria-label": n,
      "aria-disabled": a || void 0,
      disabled: a,
      onKeyDown: (c) => {
        (c.key === " " || c.key === "Enter") && !c.repeat && (c.preventDefault(), r());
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
const Ks = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], si = {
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
function ie(e) {
  if (!e) return;
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), i = Number.parseInt(n[1], 10), r = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(i) || !Number.isFinite(r)) && !(i < 1 || i > 12 || a < 1 || a > tt(r, i)))
    return { year: r, month: i, day: a };
}
function tt(e, n) {
  return new Date(Date.UTC(e, n, 0)).getUTCDate();
}
function _(e) {
  return `${ve(e.day)}/${ve(e.month)}/${e.year}`;
}
function Y(e) {
  return Math.floor(Date.UTC(e.year, e.month - 1, e.day) / 864e5);
}
function me(e) {
  const n = new Date(e * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function ee(e) {
  const n = ie(e);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function ve(e) {
  return e < 10 ? `0${e}` : String(e);
}
function oi(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function jt(e, n) {
  const a = (oi(e) - n + 7) % 7;
  return me(Y(e) - a);
}
function Zt(e) {
  return { year: e.year, month: e.month, day: 1 };
}
function di(e) {
  return { year: e.year, month: e.month, day: tt(e.year, e.month) };
}
function Ie(e, n) {
  const a = ie(e.start);
  if (!a) return e;
  if (e.size === "week")
    return { ...e, start: _(jt(a, n)) };
  if (e.size === "month")
    return { ...e, start: _(Zt(a)) };
  if (e.size === "custom") {
    const i = ie(e.end ?? e.start) ?? a, [r, s] = Y(a) <= Y(i) ? [a, i] : [i, a];
    return { size: "custom", start: _(r), end: _(s) };
  }
  return { ...e, start: _(a) };
}
function Te(e) {
  const n = ie(e.start);
  return n ? e.size === "day" ? n : e.size === "week" ? me(Y(n) + 6) : e.size === "month" ? di(n) : ie(e.end ?? e.start) ?? n : Ae();
}
function ot(e, n, a) {
  const i = Ie(e, n), r = ie(i.start);
  if (!r) return i;
  if (i.size === "month") {
    const s = r.month + a, o = s < 1 ? { year: r.year - 1, month: 12, day: 1 } : s > 12 ? { year: r.year + 1, month: 1, day: 1 } : { year: r.year, month: s, day: 1 };
    return { size: "month", start: _(o) };
  }
  if (i.size === "week")
    return { size: "week", start: _(me(Y(r) + a * 7)) };
  if (i.size === "custom") {
    const s = Y(Te(i)) - Y(r) + 1, o = a * s;
    return {
      size: "custom",
      start: _(me(Y(r) + o)),
      end: _(me(Y(Te(i)) + o))
    };
  }
  return { size: "day", start: _(me(Y(r) + a)) };
}
function li(e, n, a) {
  return e === "month" ? { size: "month", start: _(Zt(a)) } : e === "week" ? { size: "week", start: _(jt(a, n)) } : { size: "day", start: _(a) };
}
function ci(e, n) {
  return ee(e.start) === ee(n.start) && e.size === n.size;
}
function Ae() {
  const e = /* @__PURE__ */ new Date();
  return { year: e.getFullYear(), month: e.getMonth() + 1, day: e.getDate() };
}
function Ce(e) {
  return m(si[e]);
}
function je(e) {
  return `${e.day} ${Ce(e.month)}`;
}
function $t(e, n, a = Ae()) {
  const i = Ie(e, n), r = ie(i.start);
  if (!r) return { text: "", spoken: "" };
  const s = Te(i);
  return i.size === "month" ? {
    text: `${ve(r.month)}/${r.year}`,
    spoken: `${Ce(r.month)} ${r.year}`
  } : i.size === "week" ? {
    text: `${dt(r)} – ${dt(s)}`,
    spoken: `${je(r)} ${m("period.spokenTo")} ${lt(s, r)}`
  } : i.size === "custom" ? {
    text: `${_(r)} – ${_(s)}`,
    spoken: `${je(r)} ${m("period.spokenTo")} ${lt(s, r)}`
  } : {
    text: Y(r) === Y(a) ? m("dateWord.today") : _(r),
    spoken: `${r.day} ${Ce(r.month)} ${r.year}`
  };
}
function dt(e) {
  return `${ve(e.day)}/${ve(e.month)}`;
}
function lt(e, n) {
  return e.year !== n.year ? `${je(e)} ${e.year} ${n.year}` : e.month !== n.month ? `${je(e)} ${e.year}` : `${e.day} ${Ce(e.month)} ${e.year}`;
}
function te({
  label: e,
  onPress: n,
  onLongPress: a,
  disabled: i = !1,
  density: r = "regular",
  className: s,
  id: o,
  style: d,
  ref: l,
  children: c,
  ...f
}) {
  const { isPressed: u, pressProps: p } = M({ onPress: n, onLongPress: a, disabled: i }), b = [
    "mds-icon-button",
    r === "large" ? "mds-icon-button--large" : "",
    u ? "mds-icon-button--pressed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: l,
      id: o,
      style: d,
      ...f,
      ...p,
      type: "button",
      className: b,
      "aria-label": e,
      disabled: i,
      children: c
    }
  );
}
const Qs = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
], Ue = [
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
function mi({
  month: e,
  value: n,
  items: a,
  min: i,
  max: r,
  weekStart: s = 0,
  mode: o = "single",
  onChange: d,
  className: l,
  id: c,
  style: f,
  ref: u,
  ...p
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
    () => hi(g.year, g.month, s),
    [g.year, g.month, s]
  ), x = o === "single" && typeof n == "string" ? n : void 0, v = o === "range" && n !== void 0 && typeof n != "string" ? n : void 0, y = k.flat().find((w) => w !== null)?.date, N = ["mds-month-grid", `mds-month-grid--${o}`, l].filter(Boolean).join(" "), B = m("month.srGrid", { month: m(Vt[g.month]), year: g.year }), S = (w) => {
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
  return /* @__PURE__ */ h(
    "div",
    {
      ref: u,
      id: c,
      style: f,
      className: N,
      role: "grid",
      "aria-label": B,
      "data-month": `${String(g.month).padStart(2, "0")}/${g.year}`,
      onKeyDown: o === "view" ? void 0 : (w) => bi(w),
      ...p,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-month-days", role: "row", children: Ue.map((w, j) => /* @__PURE__ */ t("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: m(Ue[(j + s) % 7]) }, j)) }),
        k.map((w, j) => /* @__PURE__ */ t("div", { className: "mds-month-week", role: "row", children: w.map((T, $) => {
          if (!T)
            return /* @__PURE__ */ t("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, $);
          const C = T.date === y;
          return /* @__PURE__ */ t(
            ui,
            {
              day: T,
              selected: x === T.date,
              rangeStart: v?.start === T.date,
              rangeEnd: v?.end === T.date,
              inRange: v?.start !== void 0 && v?.end !== void 0 && ee(v.start) <= ee(T.date) && ee(T.date) <= ee(v.end),
              count: a?.[T.date] ?? 0,
              disabled: i !== void 0 && ee(T.date) < ee(i) || r !== void 0 && ee(T.date) > ee(r),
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
function ui({
  day: e,
  selected: n,
  rangeStart: a,
  rangeEnd: i,
  inRange: r,
  count: s,
  disabled: o,
  focusable: d,
  mode: l,
  isToday: c,
  onPick: f
}) {
  const u = l !== "view" && !o, { isPressed: p, pressProps: b } = M({
    onPress: () => f(e),
    disabled: !u
  }), g = pi(e, c, s), k = [
    "mds-month-cell-button",
    n || a || i ? "mds-month-cell-button--selected" : "",
    r ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    i ? "mds-month-cell-button--range-end" : "",
    c ? "mds-month-cell-button--today" : "",
    p ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), x = /* @__PURE__ */ h("span", { className: s >= 1 ? "mds-month-dots" : "mds-month-dots mds-month-dots--empty", "aria-hidden": "true", children: [
    s >= 1 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
    s >= 2 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
    s >= 3 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null
  ] }), v = /* @__PURE__ */ t("span", { className: "mds-month-mark", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) });
  return /* @__PURE__ */ t("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || i || r ? !0 : void 0, children: l === "view" ? /* @__PURE__ */ h("span", { className: "mds-month-cell-static", "data-day": e.date, children: [
    v,
    x
  ] }) : /* @__PURE__ */ h(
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
function hi(e, n, a) {
  const i = tt(e, n), r = (new Date(Date.UTC(e, n - 1, 1)).getUTCDay() - a + 7) % 7, s = [];
  for (let d = 0; d < r; d += 1) s.push(null);
  for (let d = 1; d <= i; d += 1)
    s.push({ year: e, month: n, day: d, date: _({ year: e, month: n, day: d }) });
  for (; s.length % 7 !== 0; ) s.push(null);
  const o = [];
  for (let d = 0; d < s.length; d += 7) o.push(s.slice(d, d + 7));
  return o;
}
function pi(e, n, a) {
  let i = m("month.srCell", {
    day: e.day,
    month: m(Vt[e.month]),
    weekday: m(Ue[fi(e)])
  });
  return n && (i = m("month.srCellToday", { name: i, today: m("dateWord.today") })), a > 0 && (i = m("month.srCellCount", { name: i, counted: wt(a, Nt.dayItems) })), i;
}
function fi(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function bi(e) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = gi(n.dataset.day);
  if (!a) return;
  e.preventDefault();
  const i = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : e.key === "ArrowUp" ? -7 : 7, r = _(me(Y(a) + i)), s = e.currentTarget.querySelector(`button[data-day="${r}"]`);
  s && !s.disabled && s.focus();
}
function gi(e) {
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), i = Number.parseInt(n[1], 10), r = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(i) || !Number.isFinite(r)))
    return { year: r, month: i, day: a };
}
const Xs = [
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
function re({
  variant: e = "primary",
  mode: n = "surface",
  size: a = "md",
  loading: i = !1,
  leading: r,
  trailing: s,
  onPress: o,
  onLongPress: d,
  disabled: l = !1,
  className: c,
  id: f,
  style: u,
  ref: p,
  children: b,
  ...g
}) {
  const { isPressed: k, pressProps: x } = M({
    onPress: o,
    onLongPress: d,
    disabled: l || i
  }), v = Pt(i), y = [
    "mds-button",
    `mds-button--${e}`,
    `mds-button--${a}`,
    n === "canvas" ? "mds-button--on-canvas" : "",
    k ? "mds-button--pressed" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      ref: p,
      id: f,
      style: u,
      ...g,
      ...x,
      type: "button",
      className: y,
      disabled: l,
      "aria-busy": i || void 0,
      children: [
        v ? /* @__PURE__ */ t("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : r ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: r }) : null,
        /* @__PURE__ */ t("span", { className: "mds-button-label", children: b }),
        s ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: s }) : null
      ]
    }
  );
}
const Js = [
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
function Fe({
  label: e,
  onPress: n,
  loading: a = !1,
  disabled: i = !1,
  caption: r,
  onRetry: s,
  leading: o = !0,
  trailing: d,
  className: l,
  id: c,
  style: f,
  ref: u,
  ...p
}) {
  const b = dn(), g = b.keyboardHeight > 0 ? {
    bottom: `calc(${b.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, k = ["mds-action-bar", o ? "mds-action-bar--more" : "", l].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      ref: u,
      id: c,
      style: { ...g, ...f },
      className: k,
      role: "group",
      "aria-label": e,
      ...p,
      children: [
        r ? /* @__PURE__ */ t(re, { variant: "text", onPress: s, className: "mds-action-bar-secondary", children: r }) : null,
        /* @__PURE__ */ t(
          re,
          {
            variant: "primary",
            onPress: n,
            loading: a,
            disabled: i,
            leading: d,
            className: "mds-action-bar-primary",
            children: e
          }
        )
      ]
    }
  );
}
const eo = [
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
  disabled: i = !1,
  label: r,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  return /* @__PURE__ */ t(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: ["mds-segmented", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": r,
      ...c,
      children: e.map((f) => /* @__PURE__ */ t(
        ki,
        {
          segment: f,
          selected: f.value === n,
          disabled: i || f.disabled === !0,
          onChange: a
        },
        f.value
      ))
    }
  );
}
function ki({
  segment: e,
  selected: n,
  disabled: a,
  onChange: i
}) {
  const { isPressed: r, pressProps: s } = M({ onPress: () => i(e.value), disabled: a }), o = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    r ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      className: o,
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
const to = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], Re = /* @__PURE__ */ new Set();
function K({
  label: e,
  variant: n = "detail",
  children: a,
  header: i,
  headerActions: r,
  onDismiss: s,
  className: o,
  id: d,
  style: l,
  ref: c,
  ...f
}) {
  const u = F(null), [p, b] = A(0), [g, k] = A(!1), [x, v] = A(!1), y = F(0), N = F(0), B = F(0), S = F(null), w = F(s);
  q(() => {
    w.current = s;
  }, [s]);
  const j = Q(() => {
    S.current?.focus?.(), w.current();
  }, []), [T] = A(() => /* @__PURE__ */ Symbol("sheet")), [$] = A(() => (Re.add(T), Re.size >= 2 ? 2 : 1));
  q(
    () => () => {
      Re.delete(T);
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
        H && (H.style.transform = p ? `translateY(${p}px)` : ""), v(!1);
      }
      y.current = 0, N.current = I.clientY, B.current = performance.now(), k(!0), I.currentTarget.setPointerCapture?.(I.pointerId);
    }
  }, O = () => {
    if (!g) return;
    k(!1);
    const I = p > C(), E = y.current > 0.6;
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
    n === "form" ? "mds-sheet--form" : "",
    $ === 2 ? "mds-sheet--stacked" : "",
    g ? "mds-sheet--dragging" : "",
    x ? "mds-sheet--closing" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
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
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-sheet-scrim",
            onClick: () => P(),
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ h(
          "div",
          {
            className: "mds-sheet-panel",
            style: p ? { transform: `translateY(${p}px)` } : void 0,
            children: [
              /* @__PURE__ */ h(
                "div",
                {
                  className: "mds-sheet-grab",
                  onPointerDown: (I) => {
                    V.current = I.clientY - p, D(I);
                  },
                  onPointerMove: Z,
                  onPointerUp: O,
                  onPointerCancel: O,
                  children: [
                    /* @__PURE__ */ t("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                    /* @__PURE__ */ t("header", { className: "mds-sheet-header", children: i !== void 0 ? i : /* @__PURE__ */ t("h2", { className: "mds-sheet-title mds-type-title-section", children: e }) })
                  ]
                }
              ),
              /* @__PURE__ */ t("div", { className: "mds-sheet-close", children: /* @__PURE__ */ t(te, { label: e, onPress: P, children: /* @__PURE__ */ t(Tn, {}) }) }),
              r ? /* @__PURE__ */ t("div", { className: "mds-sheet-actions", children: r }) : null,
              /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: a })
            ]
          }
        )
      ]
    }
  );
}
const no = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked"
], It = ["day", "week", "month"];
function xi({
  value: e,
  items: n = It,
  max: a,
  weekStart: i = 0,
  onChange: r,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const [f, u] = A(!1), p = Ie(e, i), b = Ae(), g = $t(p, i, b), k = ot(p, i, 1), x = ie(a), v = x !== void 0 && Y(Te(k)) > Y(x), y = p.size === "day" || p.size === "week" || p.size === "month" ? li(p.size, i, b) : void 0, N = y !== void 0 && !ci(p, y), B = ["mds-period-switcher", s].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { ref: l, id: o, style: d, className: B, "data-size": p.size, ...c, children: [
    /* @__PURE__ */ t(
      te,
      {
        label: m(ct(p.size, -1)),
        onPress: () => r?.(ot(p, i, -1)),
        children: /* @__PURE__ */ t(Pn, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ t(yi, { text: g.text }) : /* @__PURE__ */ t(
      vi,
      {
        name: m("period.srName", { spoken: g.spoken }),
        text: g.text,
        onOpen: () => u(!0)
      }
    ),
    /* @__PURE__ */ t(
      te,
      {
        label: m(ct(p.size, 1)),
        onPress: () => r?.(k),
        disabled: v,
        children: /* @__PURE__ */ t(Xe, { size: 24 })
      }
    ),
    N && y ? /* @__PURE__ */ t(
      re,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        onPress: () => r?.(y),
        children: m(Si(p.size))
      }
    ) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: g.spoken }),
    f && n.length > 1 ? /* @__PURE__ */ t(
      Ni,
      {
        value: p,
        items: n,
        weekStart: i,
        onResize: (S) => {
          r?.(S), u(!1);
        },
        onDismiss: () => u(!1)
      }
    ) : null
  ] });
}
function vi({
  name: e,
  text: n,
  onOpen: a
}) {
  const { isPressed: i, pressProps: r } = M({ onPress: a }), s = [
    "mds-period-label",
    "mds-period-label--button",
    i ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("button", { type: "button", className: s, "aria-label": e, ...r, children: [
    /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: n }, n),
    /* @__PURE__ */ t(Je, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function yi({ text: e }) {
  return /* @__PURE__ */ t("span", { className: "mds-period-label", children: /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: e }, e) });
}
function Ni({
  value: e,
  items: n,
  weekStart: a,
  onResize: i,
  onDismiss: r
}) {
  const [s, o] = A(!1), d = It.filter((l) => n.includes(l)).map((l) => ({
    value: l,
    label: m(Ai(l))
  }));
  return /* @__PURE__ */ h(K, { label: m("period.sheetTitle"), onDismiss: r, children: [
    d.length > 1 ? /* @__PURE__ */ t(
      nt,
      {
        label: m("period.sizeGroup"),
        leading: d,
        value: e.size === "custom" ? "" : e.size,
        onChange: (l) => {
          i(Ie({ size: l, start: e.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ t(wi, { armed: s, onArm: () => o(!0) }) : null,
    s ? /* @__PURE__ */ t(Fe, { label: m("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function wi({ armed: e, onArm: n }) {
  const { isPressed: a, pressProps: i } = M({ onPress: n }), r = [
    "mds-period-custom",
    e ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", className: r, "aria-pressed": e, ...i, children: /* @__PURE__ */ t("span", { className: "mds-period-custom-text mds-type-body-strong", children: m("period.custom") }) });
}
function Ai(e) {
  return e === "day" ? "period.day" : e === "week" ? "period.week" : e === "month" ? "period.month" : "period.custom";
}
function ct(e, n) {
  return e === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : e === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : e === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function Si(e) {
  return e === "week" ? "period.thisWeek" : e === "month" ? "period.thisMonth" : "period.today";
}
const ao = [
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
function Ft({ label: e, value: n, min: a, max: i, onChange: r, onDismiss: s }) {
  const [o, d] = A(() => {
    const c = ie(n) ?? Ae();
    return { size: "month", start: `01/${String(c.month).padStart(2, "0")}/${c.year}` };
  }), l = o.start.slice(3);
  return /* @__PURE__ */ h(K, { label: e, onDismiss: s, children: [
    /* @__PURE__ */ t(xi, { items: ["month"], value: o, onChange: d }),
    /* @__PURE__ */ t(
      mi,
      {
        className: "mds-date-sheet-grid",
        month: l,
        mode: "single",
        weekStart: 0,
        value: Pi(n, l) ? n : void 0,
        min: a,
        max: i,
        onChange: (c) => typeof c == "string" && r?.(c)
      },
      l
    )
  ] });
}
function Pi(e, n) {
  const a = ie(e);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function io({
  label: e,
  value: n,
  min: a,
  max: i,
  onChange: r,
  optional: s = !1,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: c,
  style: f,
  ref: u,
  ...p
}) {
  const [b, g] = A(!1), k = [
    "mds-date-field",
    d === "error" ? "mds-date-field--error" : "",
    o ? "mds-date-field--disabled" : "",
    l
  ].filter(Boolean).join(" "), x = n !== void 0 ? $t({ size: "day", start: n }, 0).spoken : void 0, v = x !== void 0 ? m("datePicker.srName", { label: e, date: x }) : e;
  return /* @__PURE__ */ h("span", { ref: u, id: c, style: f, className: k, ...p, children: [
    /* @__PURE__ */ t("span", { className: "mds-date-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Bi,
      {
        name: v,
        text: n,
        disabled: o,
        error: d === "error",
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        optional: s,
        onClearValue: () => r?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-field-error mds-type-caption", children: m("dateQuick.choose") }) : null,
    b ? /* @__PURE__ */ t(
      Ft,
      {
        label: e,
        value: n,
        min: a,
        max: i,
        onChange: (y) => {
          r?.(y), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function Bi({
  name: e,
  text: n,
  disabled: a,
  error: i,
  onOpen: r,
  hasValue: s,
  optional: o,
  onClearValue: d
}) {
  const { isPressed: l, pressProps: c } = M({ onPress: r, disabled: a }), f = [
    "mds-text-field-input",
    "mds-picker-field-box",
    l ? "mds-picker-field-box--pressed" : "",
    i ? "mds-date-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        className: f,
        "aria-label": e,
        disabled: a,
        ...c,
        children: [
          n ? /* @__PURE__ */ t("span", { className: "mds-date-field-text", children: n }) : /* @__PURE__ */ t("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ t(Tt, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    o && s ? /* @__PURE__ */ t(te, { label: m("sr.clear"), disabled: a, onPress: d, children: /* @__PURE__ */ t(Ne, { size: 20 }) }) : null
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
function Oe(e) {
  if (!e) return Number.NaN;
  const n = e.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), i = Number.parseInt(n[1], 10), r = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(i) || !Number.isFinite(r) ? Number.NaN : r * 1e4 + i * 100 + a;
}
function so({
  label: e,
  value: n,
  items: a,
  min: i,
  max: r,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: c,
  style: f,
  ref: u,
  ...p
}) {
  const [b, g] = A(!1), k = a.some((N) => N.value === n), x = n !== void 0 && !k ? n : void 0, v = (N) => {
    const B = Oe(N), S = Oe(i), w = Oe(r);
    return !!(Number.isFinite(B) && Number.isFinite(S) && B < S || Number.isFinite(B) && Number.isFinite(w) && B > w);
  }, y = [
    "mds-date-quick",
    d === "error" ? "mds-date-quick--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      ref: u,
      id: c,
      style: f,
      className: y,
      role: "radiogroup",
      "aria-label": e,
      "data-value": n ?? "",
      ...p,
      children: [
        /* @__PURE__ */ h("div", { className: "mds-date-quick-row", children: [
          a.map((N) => /* @__PURE__ */ t(
            Hi,
            {
              item: N,
              selected: N.value === n,
              disabled: o || v(N.value),
              onChange: s
            },
            N.value
          )),
          /* @__PURE__ */ t(
            Mi,
            {
              customDate: x,
              disabled: o,
              onChange: s,
              onOpenSheet: () => g(!0)
            }
          )
        ] }),
        d === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-quick-error mds-type-caption", children: m("dateQuick.choose") }) : null,
        b ? /* @__PURE__ */ t(
          Ft,
          {
            label: m("dateQuick.other"),
            value: x,
            min: i,
            max: r,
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
function Hi({
  item: e,
  selected: n,
  disabled: a,
  onChange: i
}) {
  const { isPressed: r, pressProps: s } = M({ onPress: () => i?.(e.value), disabled: a }), o = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    n ? "mds-filter-chip--selected" : "",
    r ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: o,
      "aria-checked": n,
      "aria-label": m("dateQuick.chipName", { label: e.label, value: e.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
    }
  );
}
function Mi({
  customDate: e,
  disabled: n,
  onChange: a,
  onOpenSheet: i
}) {
  const r = e !== void 0, { isPressed: s, pressProps: o } = M({
    onPress: () => r ? a?.(e) : i(),
    disabled: n
  }), d = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    "mds-date-quick-chip--other",
    r ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": r,
      "aria-label": r ? e : m("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...o,
      children: r ? /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: e }) : /* @__PURE__ */ h(ne, { children: [
        /* @__PURE__ */ t(Tt, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: m("dateQuick.other") })
      ] })
    }
  );
}
const oo = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function Ti(e) {
  return e < 10 ? `0${e}` : String(e);
}
function Lt(e) {
  const n = Math.max(0, Math.min(1439, Math.round(e))), a = Math.floor(n / 60), i = n % 60, r = a < 12, o = `${a % 12 === 0 ? 12 : a % 12}:${Ti(i)}`;
  return {
    text: `${o} ${m(r ? "time.am" : "time.pm")}`,
    spoken: `${o} ${m(r ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const mt = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function lo({
  label: e,
  value: n,
  step: a = 15,
  min: i,
  max: r,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: c,
  style: f,
  ref: u,
  ...p
}) {
  const [b, g] = A(!1), k = n !== void 0 ? Lt(n) : void 0, x = [
    "mds-time-field",
    d === "error" ? "mds-time-field--error" : "",
    o ? "mds-time-field--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { ref: u, id: c, style: f, className: x, ...p, children: [
    /* @__PURE__ */ t("span", { className: "mds-time-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Ci,
      {
        label: e,
        formatted: k,
        disabled: o,
        error: d === "error",
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-time-field-error mds-type-caption", children: m("timePicker.choose") }) : null,
    b ? /* @__PURE__ */ t(
      ji,
      {
        label: e,
        value: n,
        step: a,
        min: i,
        max: r,
        onApply: (v) => {
          s?.(v), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function Ci({
  label: e,
  formatted: n,
  disabled: a,
  error: i,
  onOpen: r,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: d, pressProps: l } = M({ onPress: r, disabled: a }), c = n ? m("timePicker.srName", { label: e, time: n.spoken }) : e, f = [
    "mds-text-field-input",
    "mds-picker-field-box",
    d ? "mds-picker-field-box--pressed" : "",
    i ? "mds-time-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        className: f,
        "aria-label": c,
        disabled: a,
        "data-ds-exempt": "",
        ...l,
        children: [
          n ? /* @__PURE__ */ t("span", { className: "mds-time-field-text", children: n.text }) : /* @__PURE__ */ t("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ t(Aa, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    s ? /* @__PURE__ */ t(te, { label: m("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ t(Ne, { size: 20 }) }) : null
  ] });
}
function ji({
  label: e,
  value: n,
  step: a,
  min: i,
  max: r,
  onApply: s,
  onDismiss: o
}) {
  const [d, l] = A(n), [c, f] = A(n !== void 0 && n >= 720 ? "pm" : "am"), u = d !== void 0 ? Lt(d) : void 0, p = c === "am", b = Zi(a), g = (y) => (i === void 0 || y >= i) && (r === void 0 || y <= r), k = (y) => b.some((N) => g(ze(y, N, p))), x = (y) => mt.some((N) => g(ze(N, y, p))), v = () => {
    d !== void 0 && s(d);
  };
  return /* @__PURE__ */ h(K, { variant: "form", label: e, onDismiss: o, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-time-sheet-value mds-type-number-lg", children: u ? u.text : m("money.missing") }) }),
    /* @__PURE__ */ t(
      nt,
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
    /* @__PURE__ */ t(
      ut,
      {
        title: m("time.hour"),
        options: mt.map((y) => ({
          value: String(y),
          label: String(y),
          disabled: !k(y)
        })),
        selected: d === void 0 ? void 0 : String(Math.floor(d / 60) % 12 === 0 ? 12 : Math.floor(d / 60) % 12),
        onChange: (y) => {
          const N = Number.parseInt(y, 10), B = d === void 0 ? 0 : d % 60;
          l(ze(N, B, p));
        }
      }
    ),
    /* @__PURE__ */ t(
      ut,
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
    /* @__PURE__ */ t(Fe, { label: m("timePicker.apply"), onPress: v, disabled: d === void 0, leading: !0 })
  ] });
}
function ze(e, n, a) {
  return (e % 12 + (a ? 0 : 12)) * 60 + n;
}
function Zi(e) {
  const n = e > 0 && 60 % e === 0 ? e : 15;
  return Array.from({ length: 60 / n }, (a, i) => i * n);
}
function ut({
  title: e,
  options: n,
  selected: a,
  onChange: i
}) {
  return /* @__PURE__ */ h("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ t("span", { className: "mds-time-slot-title mds-type-label-strong", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": e, children: n.map((r) => /* @__PURE__ */ t(
      $i,
      {
        option: r,
        selected: r.value === a,
        onChange: i
      },
      r.value
    )) })
  ] });
}
function $i({
  option: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: i, pressProps: r } = M({ onPress: () => a(e.value), disabled: e.disabled }), s = [
    "mds-filter-chip",
    "mds-time-slot-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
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
      ...r,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-time-slot-chip-label", children: e.label })
    }
  );
}
const co = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function Vi(e) {
  return e === 1 ? m("duration.hourOne") : e === 2 ? m("duration.hourTwo") : `${e} ${e >= 3 && e <= 10 ? m("duration.hourFew") : m("duration.hourMany")}`;
}
function Ii(e) {
  return e === 1 ? m("duration.minuteOne") : e === 2 ? m("duration.minuteTwo") : `${e} ${e >= 3 && e <= 10 ? m("duration.minuteFew") : m("duration.minuteMany")}`;
}
function We(e) {
  const n = Math.max(0, Math.min(1440, Math.round(e))), a = Math.floor(n / 60), i = n % 60, r = [];
  return a > 0 && r.push(Vi(a)), i === 30 && a > 0 ? r.push(m("duration.half")) : i > 0 && r.push(`${a > 0 ? m("duration.and") : ""}${Ii(i)}`), r.join(" ");
}
const Fi = [15, 30, 45, 60, 90, 120, 180, 240];
function mo({
  label: e,
  value: n,
  min: a = 15,
  max: i = 720,
  step: r = 15,
  onChange: s,
  disabled: o = !1,
  className: d,
  id: l,
  style: c,
  ref: f,
  ...u
}) {
  const [p, b] = A(!1), g = [
    "mds-duration-field",
    o ? "mds-duration-field--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { ref: f, id: l, style: c, className: g, ...u, children: [
    /* @__PURE__ */ t("span", { className: "mds-duration-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Li,
      {
        label: e,
        text: n !== void 0 ? We(n) : void 0,
        disabled: o,
        onOpen: () => b(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    p ? /* @__PURE__ */ t(
      Di,
      {
        label: e,
        value: n,
        min: a,
        max: i,
        step: r,
        onApply: (k) => {
          s?.(k), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function Li({
  label: e,
  text: n,
  disabled: a,
  onOpen: i,
  hasValue: r,
  onClearValue: s
}) {
  const { isPressed: o, pressProps: d } = M({ onPress: i, disabled: a }), l = n ? m("durationPicker.srName", { label: e, duration: n }) : e, c = [
    "mds-text-field-input",
    "mds-picker-field-box",
    o ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: c,
        "aria-label": l,
        disabled: a,
        "data-ds-exempt": "",
        ...d,
        children: /* @__PURE__ */ t("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    r ? /* @__PURE__ */ t(te, { label: m("sr.clear"), disabled: a, onPress: s, children: /* @__PURE__ */ t(Ne, { size: 20 }) }) : null
  ] });
}
function Di({
  label: e,
  value: n,
  min: a,
  max: i,
  step: r,
  onApply: s,
  onDismiss: o
}) {
  const [d, l] = A(n), c = d !== void 0 ? We(d) : void 0;
  return /* @__PURE__ */ h(K, { label: e, onDismiss: o, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: c ?? m("money.missing") }) }),
    /* @__PURE__ */ t("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": m("duration.common"), children: Fi.map((f) => /* @__PURE__ */ t(
      Ei,
      {
        label: We(f),
        selected: d === f,
        onChange: () => l(f)
      },
      f
    )) }),
    /* @__PURE__ */ h("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ t("span", { className: "mds-duration-other-title mds-type-label-strong", children: m("duration.other") }),
      /* @__PURE__ */ t(
        ri,
        {
          label: m("duration.other"),
          value: d,
          min: a,
          max: i,
          step: r,
          onChange: (f) => l(Math.min(Math.max(f, a), i))
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: c ?? "" }),
      /* @__PURE__ */ t("span", { className: "mds-duration-other-text mds-type-body", children: c ?? "" })
    ] }),
    /* @__PURE__ */ t(
      Fe,
      {
        label: m("durationPicker.apply"),
        onPress: () => d !== void 0 && s(d),
        disabled: d === void 0,
        leading: !0
      }
    )
  ] });
}
function Ei({
  label: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: i, pressProps: r } = M({ onPress: a }), s = [
    "mds-filter-chip",
    "mds-duration-common-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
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
      ...r,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-duration-common-chip-label", children: e })
    }
  );
}
const uo = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function Ri({
  label: e,
  trailing: n,
  className: a,
  id: i,
  style: r,
  ref: s,
  ...o
}) {
  return /* @__PURE__ */ h(
    "div",
    {
      ref: s,
      id: i,
      style: r,
      className: ["mds-empty-state", a].filter(Boolean).join(" "),
      ...o,
      children: [
        /* @__PURE__ */ t("p", { className: "mds-empty-state-sentence", children: e }),
        n ? /* @__PURE__ */ t("div", { className: "mds-empty-state-action", children: n }) : null
      ]
    }
  );
}
const ho = ["default", "withAction"], Oi = {
  done: ea,
  waiting: na
};
function zi(e) {
  let n = e.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function Le({
  size: e = "md",
  variant: n = "surface",
  value: a,
  tone: i,
  children: r,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const f = i === "done" || i === "waiting" ? Oi[i] : null, u = r ? void 0 : a ? zi(a) : void 0, p = [
    "mds-entity-mark",
    `mds-entity-mark--${e}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { ref: l, id: o, style: d, className: p, "aria-hidden": "true", ...c, children: [
    r ?? (u ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-initial", children: u }) : null),
    f ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ t(f, { size: 14 }) }) : null
  ] });
}
const po = [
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
function Dt({
  leading: e,
  tone: n,
  label: a,
  caption: i,
  value: r,
  trailing: s,
  onPress: o,
  landed: d = !1,
  disabled: l = !1,
  className: c,
  id: f,
  style: u,
  ref: p,
  ...b
}) {
  const { isPressed: g, pressProps: k } = M({ onPress: () => o?.(), disabled: l }), x = o !== void 0, v = [
    "mds-object-row",
    ht(e) ? "mds-object-row--icon" : "",
    g ? "mds-object-row--pressed" : "",
    d ? "mds-object-row--landed" : "",
    l ? "mds-object-row--disabled" : "",
    x ? "" : "mds-object-row--passive",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    x ? "button" : "div",
    {
      ref: p,
      id: f,
      style: u,
      type: x ? "button" : void 0,
      className: v,
      disabled: x ? l : void 0,
      ...x ? k : {},
      ...b,
      children: [
        ht(e) ? (
          /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
             icon 20 in text-secondary — no 44 mark box, a row-plain height. */
          /* @__PURE__ */ t("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: e })
        ) : /* @__PURE__ */ t(Le, { size: "md", tone: n, value: typeof e == "string" ? e : a }),
        /* @__PURE__ */ h("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: a }),
          i ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: i }) : null
        ] }),
        r !== void 0 || s ? /* @__PURE__ */ h("span", { className: "mds-object-row-end", children: [
          r !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: typeof r == "string" ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: r }) : (
            /* A Money node renders itself (its own LTR isolation, sign,
               unit and hidden-amounts behaviour) — never re-wrapped. */
            r
          ) }) : null,
          s ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: s }) : null
        ] }) : null
      ]
    }
  );
}
const fo = [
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
  className: n,
  id: a,
  style: i,
  ref: r,
  ...s
}) {
  return /* @__PURE__ */ t(
    "span",
    {
      ref: r,
      id: a,
      style: i,
      "aria-hidden": "true",
      className: ["mds-skeleton", `mds-skeleton--${e}`, n].filter(Boolean).join(" "),
      ...s
    }
  );
}
const bo = ["body", "caption", "hero", "mark"], _i = [0, 1, 2];
function go({
  label: e,
  value: n,
  items: a = [],
  mode: i = "client",
  loading: r = !1,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: c,
  style: f,
  ref: u,
  ...p
}) {
  const [b, g] = A(!1), k = [
    "mds-party-field",
    d === "error" ? "mds-party-field--error" : "",
    o ? "mds-party-field--disabled" : "",
    l
  ].filter(Boolean).join(" "), x = n !== void 0 ? m("party.srName", { label: e, name: n.label }) : m("party.srNone", { label: e });
  return /* @__PURE__ */ h("span", { ref: u, id: c, style: f, className: k, ...p, children: [
    /* @__PURE__ */ t("span", { className: "mds-party-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Gi,
      {
        name: x,
        party: n,
        disabled: o,
        error: d === "error",
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ t("span", { className: "mds-party-field-error mds-type-caption", children: m("party.choose") }) : null,
    b ? /* @__PURE__ */ t(
      Yi,
      {
        label: e,
        value: n,
        items: a,
        mode: i,
        loading: r,
        onPick: (v) => {
          s?.(v), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function Gi({
  name: e,
  party: n,
  disabled: a,
  error: i,
  onOpen: r,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: d, pressProps: l } = M({ onPress: r, disabled: a }), c = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    d ? "mds-picker-field-box--pressed" : "",
    i ? "mds-party-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: c,
        "aria-label": e,
        disabled: a,
        ...l,
        children: n ? /* @__PURE__ */ h(ne, { children: [
          /* @__PURE__ */ t(Le, { size: "sm", value: n.label }),
          /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    s ? /* @__PURE__ */ t(te, { label: m("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ t(Ne, { size: 20 }) }) : null
  ] });
}
function Yi({
  label: e,
  value: n,
  items: a,
  mode: i,
  loading: r,
  onPick: s,
  onDismiss: o
}) {
  const [d, l] = A(""), c = F(null);
  q(() => {
    c.current?.querySelector("input")?.focus();
  }, []);
  const f = d.trim().toLowerCase(), u = f ? a.filter((k) => k.label.toLowerCase().includes(f)) : a, p = f && a.some((k) => k.label.trim().toLowerCase() === f), b = d.trim(), g = b !== "" && !p;
  return /* @__PURE__ */ t(K, { label: e, onDismiss: o, children: /* @__PURE__ */ h("div", { ref: c, className: "mds-party-sheet", children: [
    /* @__PURE__ */ t(
      Ct,
      {
        label: e,
        placeholder: m("search.in", { area: e }),
        value: d,
        onChange: l
      }
    ),
    r ? /* @__PURE__ */ t("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: _i.map((k) => /* @__PURE__ */ h("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ t(z, { variant: "mark" }),
      /* @__PURE__ */ h("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ t(z, { variant: "body" }),
        /* @__PURE__ */ t(z, { variant: "caption" })
      ] })
    ] }, k)) }) : u.length === 0 && !g ? a.length === 0 ? /* @__PURE__ */ t(Ri, { label: m("party.empty") }) : null : /* @__PURE__ */ h("div", { className: "mds-party-rows", role: "listbox", "aria-label": e, children: [
      g ? /* @__PURE__ */ t(
        Ui,
        {
          name: b,
          role: i,
          onPick: () => s({ value: b, label: b })
        }
      ) : null,
      u.map((k) => /* @__PURE__ */ t(
        qi,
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
function qi({
  party: e,
  selected: n,
  onPick: a
}) {
  const { isPressed: i, pressProps: r } = M({ onPress: a }), s = [
    "mds-party-row",
    i ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("div", { className: s, role: "option", "aria-selected": n, children: /* @__PURE__ */ t(
    Dt,
    {
      label: e.label,
      caption: e.caption,
      leading: e.label,
      value: e.debt !== void 0 ? /* @__PURE__ */ t(we, { value: e.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ t(fe, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...r
    }
  ) });
}
function Ui({
  name: e,
  role: n,
  onPick: a
}) {
  const { isPressed: i, pressProps: r } = M({ onPress: a }), s = [
    "mds-party-add",
    i ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), o = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", d = m("party.add", { name: e, role: m(o) }), l = m("party.srAdd", { name: e, role: m(o) });
  return /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      className: s,
      "aria-label": l,
      ...r,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ t(Me, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-party-add-text mds-type-body-strong", children: d })
      ]
    }
  );
}
const ko = [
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
function xo({
  label: e,
  items: n,
  value: a,
  direction: i = "out",
  onChange: r,
  disabled: s = !1,
  state: o = "idle",
  className: d,
  id: l,
  style: c,
  ref: f,
  ...u
}) {
  const [p, b] = A(!1), g = [
    "mds-fund-picker",
    o === "error" ? "mds-fund-picker--error" : "",
    s ? "mds-fund-picker--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { ref: f, id: l, style: c, className: g, "data-count": n.length, ...u, children: [
    n.length === 1 ? /* @__PURE__ */ t(Wi, { fund: n[0], direction: i, disabled: s, onOpen: () => b(!0) }) : n.length <= 4 ? /* @__PURE__ */ t(
      Ki,
      {
        label: e,
        items: n,
        value: a,
        disabled: s,
        onChange: r
      }
    ) : /* @__PURE__ */ t(ne, { children: /* @__PURE__ */ t(
      Xi,
      {
        label: e,
        fund: n.find((k) => k.value === a),
        disabled: s,
        onOpen: () => b(!0)
      }
    ) }),
    o === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-picker-error mds-type-caption", children: m("fund.choose") }) : null,
    p ? /* @__PURE__ */ t(
      Ji,
      {
        label: e,
        items: n,
        value: a,
        onPick: (k) => {
          r?.(k), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function Wi({
  fund: e,
  direction: n,
  disabled: a,
  onOpen: i
}) {
  const { isPressed: r, pressProps: s } = M({ onPress: i, disabled: a }), o = [
    "mds-fund-single",
    r ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("button", { type: "button", className: o, disabled: a, ...s, children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: e.leading }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-prefix mds-type-label", children: m(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-name mds-type-body-strong", children: e.label })
  ] });
}
function Ki({
  label: e,
  items: n,
  value: a,
  disabled: i,
  onChange: r
}) {
  const { hidden: s } = le();
  return /* @__PURE__ */ h("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-chips-label mds-type-label", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": e, children: n.map((o) => /* @__PURE__ */ t(
      Qi,
      {
        fund: o,
        selected: o.value === a,
        hidden: s,
        disabled: i,
        onChange: () => r?.(o.value)
      },
      o.value
    )) })
  ] });
}
function Qi({
  fund: e,
  selected: n,
  hidden: a,
  disabled: i,
  onChange: r
}) {
  const { isPressed: s, pressProps: o } = M({ onPress: r, disabled: i || e.disabled }), d = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let l = e.label;
  if (e.balance !== void 0) {
    const c = xe(e.balance, { hidden: a, texts: U() });
    l = m("fund.srChip", { name: l, balance: c.aria });
  }
  return e.disabled && (l = m("fund.srChipDisabled", { name: l })), /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": n,
      "aria-label": l,
      disabled: i || e.disabled,
      "data-ds-exempt": "",
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: e.leading }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: e.label }),
        e.balance !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ t(we, { value: e.balance }) }) : null
      ]
    }
  );
}
function Xi({
  label: e,
  fund: n,
  disabled: a,
  onOpen: i
}) {
  const { isPressed: r, pressProps: s } = M({ onPress: i, disabled: a }), o = [
    "mds-text-field-input",
    "mds-picker-field-box",
    r ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ t("button", { type: "button", className: o, "aria-label": e, disabled: a, ...s, children: n ? /* @__PURE__ */ h(ne, { children: [
      /* @__PURE__ */ t("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function Ji({
  label: e,
  items: n,
  value: a,
  onPick: i,
  onDismiss: r
}) {
  return /* @__PURE__ */ t(K, { label: e, onDismiss: r, children: /* @__PURE__ */ t("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": e, children: n.map((s) => {
    const o = s.disabled;
    return /* @__PURE__ */ t(
      Dt,
      {
        label: s.label,
        leading: s.leading,
        value: s.balance !== void 0 ? /* @__PURE__ */ t(we, { value: s.balance }) : void 0,
        trailing: s.value === a ? /* @__PURE__ */ t(fe, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: o,
        onPress: o ? void 0 : () => i(s.value)
      },
      s.value
    );
  }) }) });
}
const vo = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function at({
  label: e,
  caption: n,
  value: a,
  onPress: i,
  onDismiss: r,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const f = F(null);
  return q(() => {
    f.current?.focus();
  }, []), /* @__PURE__ */ t(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: ["mds-confirm-sheet", s].filter(Boolean).join(" "),
      ...c,
      children: /* @__PURE__ */ h(
        K,
        {
          label: e,
          onDismiss: r,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ h("div", { className: "mds-confirm-sheet-head", children: [
              /* @__PURE__ */ t("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ t(ia, {}) }),
              /* @__PURE__ */ t("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: e }),
              /* @__PURE__ */ t("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ h("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ t(
                re,
                {
                  ref: f,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: r,
                  children: m("button.back")
                }
              ),
              /* @__PURE__ */ t(re, { variant: "danger", className: "mds-confirm-sheet-confirm", onPress: i, children: a })
            ] })
          ]
        }
      )
    }
  );
}
const yo = [
  "default",
  "focused",
  "pressed"
], er = {
  done: Bt,
  waiting: En,
  problem: et,
  info: zn
}, tr = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function nr({
  tone: e,
  label: n,
  className: a,
  id: i,
  style: r,
  ref: s,
  ...o
}) {
  const d = e === "neutral" ? null : er[e], l = ["mds-status-badge", `mds-status-badge--${e}`, a].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("span", { ref: s, id: i, style: r, className: l, ...o, children: /* @__PURE__ */ h("span", { className: "mds-status-badge-content", children: [
    d ? /* @__PURE__ */ t(d, { size: 14 }) : null,
    /* @__PURE__ */ t("span", { className: "mds-status-badge-label", children: n ?? m(tr[e]) })
  ] }, e) });
}
const No = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel"
], ar = 5 * 1024 * 1024, ir = "image/jpeg,image/png,image/webp", rr = ["image/jpeg", "image/png", "image/webp"], sr = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function wo({
  label: e,
  items: n,
  max: a = 6,
  onChange: i,
  disabled: r = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: c,
  ...f
}) {
  const [u, p] = A([]), [b, g] = A(void 0), [k, x] = A(void 0), [v, y] = A(void 0), N = F(null), B = ["mds-photo-uploader", r ? "mds-photo-uploader--disabled" : "", o].filter(Boolean).join(" "), S = F(""), [w, j] = A(""), T = (P) => {
    if (!P || P.length === 0) return;
    const Z = [], V = [];
    for (const D of Array.from(P)) {
      if (D.size > ar) {
        Z.includes("photo.tooBig") || Z.push("photo.tooBig");
        continue;
      }
      if (!rr.includes(D.type)) {
        Z.includes("photo.badType") || Z.push("photo.badType");
        continue;
      }
      if (n.length + V.length >= a) {
        Z.includes("photo.tooMany") || Z.push("photo.tooMany");
        continue;
      }
      V.push({ value: `${D.name}-${D.size}`, url: URL.createObjectURL(D), state: "uploading" });
    }
    V.length > 0 ? (p(Z.filter((D) => D !== "photo.tooMany" || V.length === 0)), S.current = m("photo.srUploading"), j(S.current), i?.([...n, ...V]), Z.length > 0 && p(Z)) : p(Z);
  }, $ = (P, Z) => {
    const V = n.findIndex((G) => G.value === P), D = V + Z;
    if (V < 0 || D < 0 || D >= n.length) return n;
    const O = [...n];
    return [O[V], O[D]] = [O[D], O[V]], O;
  }, C = n.find((P) => P.value === b);
  return /* @__PURE__ */ h("div", { ref: c, id: d, style: l, className: B, ...f, children: [
    /* @__PURE__ */ h("div", { className: "mds-photo-grid", role: "list", "aria-label": e, children: [
      n.length < a ? /* @__PURE__ */ t(
        or,
        {
          disabled: r,
          onOpen: () => N.current?.click()
        }
      ) : null,
      n.map((P, Z) => /* @__PURE__ */ t(
        dr,
        {
          item: P,
          index: Z,
          total: n.length,
          disabled: r,
          dragging: v === P.value,
          onMenu: () => g(P.value),
          onRetry: () => i?.(
            n.map((V) => V.value === P.value ? { ...V, state: "uploading" } : V)
          ),
          onDragStart: () => y(P.value),
          onDragOver: (V) => {
            if (V !== P.value) {
              const D = n.findIndex((G) => G.value === P.value), O = n.findIndex((G) => G.value === V);
              if (D >= 0 && O >= 0) {
                const G = [...n];
                [G[D], G[O]] = [G[O], G[D]], i?.(G);
              }
            }
          },
          onDragEnd: () => y(void 0)
        },
        P.value
      ))
    ] }),
    u.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: u.map((P) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: m(sr[P]) }, P)) }) : null,
    s === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: m("photo.needOne") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: w }),
    /* @__PURE__ */ t(
      "input",
      {
        ref: N,
        type: "file",
        accept: ir,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: r,
        onChange: (P) => {
          T(P.target.files), P.target.value = "";
        }
      }
    ),
    C ? /* @__PURE__ */ t(K, { label: e, onDismiss: () => g(void 0), children: /* @__PURE__ */ h("div", { className: "mds-photo-menu", role: "menu", "aria-label": e, children: [
      _e(C, n) > 0 ? /* @__PURE__ */ t(Be, { label: m("photo.makeCover"), onPress: () => {
        i?.([C, ...n.filter((P) => P.value !== C.value)]), g(void 0);
      } }) : null,
      _e(C, n) > 0 ? /* @__PURE__ */ t(Be, { label: m("photo.moveEarlier"), onPress: () => {
        i?.($(C.value, -1)), g(void 0);
      } }) : null,
      _e(C, n) < n.length - 1 ? /* @__PURE__ */ t(Be, { label: m("photo.moveLater"), onPress: () => {
        i?.($(C.value, 1)), g(void 0);
      } }) : null,
      /* @__PURE__ */ t(Be, { label: m("photo.delete"), danger: !0, onPress: () => {
        x(C.value), g(void 0);
      } })
    ] }) }) : null,
    k ? /* @__PURE__ */ t(
      at,
      {
        label: m("photo.confirmTitle"),
        caption: m("photo.confirmCaption"),
        value: m("photo.delete"),
        onPress: () => {
          i?.(n.filter((P) => P.value !== k)), x(void 0);
        },
        onDismiss: () => x(void 0)
      }
    ) : null
  ] });
}
function _e(e, n) {
  return n.findIndex((a) => a.value === e.value);
}
function or({ disabled: e, onOpen: n }) {
  const { isPressed: a, pressProps: i } = M({ onPress: n, disabled: e }), r = [
    "mds-photo-tile",
    "mds-photo-add",
    a ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      className: r,
      "aria-label": m("photo.add"),
      disabled: e,
      "data-ds-check": "photo-uploader",
      ...i,
      children: [
        /* @__PURE__ */ t(Pa, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-photo-add-label mds-type-caption-strong", children: m("photo.add") })
      ]
    }
  );
}
function dr({
  item: e,
  index: n,
  total: a,
  disabled: i,
  dragging: r,
  onMenu: s,
  onRetry: o,
  onDragStart: d,
  onDragOver: l,
  onDragEnd: c
}) {
  const f = n === 0, u = e.state === "uploading", p = e.state === "failed", b = f ? m("photo.srTileCover", { index: n + 1, total: a, cover: m("photo.cover") }) : m("photo.srTile", { index: n + 1, total: a }), { pressProps: g } = M({
    onPress: () => {
    },
    onLongPress: d,
    disabled: i || u
  }), k = [
    "mds-photo-tile",
    "mds-photo-photo",
    u ? "mds-photo-photo--uploading" : "",
    p ? "mds-photo-photo--failed" : "",
    r ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return q(() => {
    if (p) {
      const x = document.createElement("span");
      x.className = "mds-visually-hidden", x.setAttribute("role", "alert"), x.textContent = m("photo.srFailed"), document.body.appendChild(x);
      const v = window.setTimeout(() => x.remove(), 100);
      return () => {
        window.clearTimeout(v), x.remove();
      };
    }
  }, [p]), /* @__PURE__ */ h(
    "div",
    {
      className: k,
      role: "listitem",
      "aria-label": p ? m("photo.srTileFailed", { name: b }) : b,
      onPointerOver: r ? (x) => {
        const v = x.currentTarget.dataset.photo;
        v && l(v);
      } : void 0,
      "data-photo": e.value,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-photo-frame", ...r ? {} : g, onPointerUp: r ? c : void 0, children: e.url ? /* @__PURE__ */ t("img", { src: e.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ t("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        f ? /* @__PURE__ */ t("span", { className: "mds-photo-cover", children: /* @__PURE__ */ t(nr, { tone: "neutral", label: m("photo.cover") }) }) : null,
        !u && !p ? /* @__PURE__ */ t("span", { className: "mds-photo-more", children: /* @__PURE__ */ t(te, { label: m("photo.more"), onPress: s, disabled: i, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Xn, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        p ? /* @__PURE__ */ t("span", { className: "mds-photo-retry", children: /* @__PURE__ */ t(te, { label: m("photo.retry"), onPress: o, disabled: i, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Ht, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function Be({ label: e, danger: n, onPress: a }) {
  const { isPressed: i, pressProps: r } = M({ onPress: a }), s = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    i ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", role: "menuitem", className: s, ...r, children: /* @__PURE__ */ t("span", { className: "mds-photo-menu-label mds-type-body-strong", children: e }) });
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
], pt = 60, lr = 50, cr = [0.4, 0.7, 1, 0.6, 0.35];
function So({
  value: e,
  state: n = "idle",
  onChange: a,
  disabled: i = !1,
  permissionDenied: r = !1,
  supported: s = !0,
  className: o,
  id: d,
  style: l,
  ref: c,
  ...f
}) {
  const [u, p] = A(!1), [b, g] = A(0), [k, x] = A(!0), [v, y] = A(void 0), N = F(null), B = ["mds-voice-input", i ? "mds-voice-input--disabled" : "", o].filter(Boolean).join(" "), [S, w] = A("");
  q(() => {
    if (!u) return;
    const P = window.setInterval(() => {
      g((Z) => Z + 1 >= pt ? (p(!1), y(m("voice.endedAtMinute")), w(m("voice.endedAtMinute")), pt) : Z + 1);
    }, 1e3);
    return () => window.clearInterval(P);
  }, [u]), q(() => {
    !u && b > 0 && N.current?.focus();
  }, [u, b]);
  const j = () => {
    g(0), x(!0), y(void 0), p(!0), w(m("voice.started"));
  }, T = () => {
    p(!1), (e === void 0 || e === "") && x(!1), w(m("voice.ended"));
  }, $ = `${Math.floor(b / 60)}:${String(b % 60).padStart(2, "0")}`, C = b >= lr;
  return /* @__PURE__ */ h("div", { ref: c, id: d, style: l, className: B, ...f, children: [
    u ? /* @__PURE__ */ h("div", { className: "mds-voice-bar", role: "status", "aria-label": m("voice.recording"), children: [
      /* @__PURE__ */ t("span", { className: "mds-voice-wave", "aria-hidden": "true", children: cr.map((P, Z) => /* @__PURE__ */ t("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": P }, Z)) }),
      /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", children: m("voice.recordingWord") }),
      /* @__PURE__ */ h("span", { className: C ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        $,
        C ? ` ${m("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ t(te, { label: m("voice.stop"), onPress: T, children: /* @__PURE__ */ t(Ta, { size: 24 }) })
    ] }) : /* @__PURE__ */ h("div", { className: "mds-voice-row", children: [
      s ? /* @__PURE__ */ t(te, { label: m("voice.start"), onPress: j, disabled: i || n === "loading", children: /* @__PURE__ */ t(Ha, { size: 24 }) }) : null,
      e !== void 0 || !k || b > 0 ? /* @__PURE__ */ h("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ t(
          Qa,
          {
            label: m("voice.review"),
            value: e ?? "",
            onChange: a,
            disabled: i,
            ref: N
          }
        ),
        /* @__PURE__ */ t(re, { variant: "primary", onPress: () => {
        }, disabled: e === void 0 || e === "", children: m("voice.send") })
      ] }) : null
    ] }),
    k ? null : /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: m("voice.heardNothing") }),
    v ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: v }) : null,
    r ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: m("voice.permission") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: S })
  ] });
}
const Po = [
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
], ft = ye("quality.slide-confirm-ratio"), mr = ye("motion.hold-confirm.ms"), ur = ye("motion.press-cancel-px");
function hr() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const pr = { max: 0, direction: "rtl" };
function Bo({
  label: e,
  onChange: n,
  disabled: a = !1,
  state: i = "idle",
  className: r,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = F(null), f = F(null), [u, p] = A(0), [b, g] = A(!1), [k, x] = A(!1), [v, y] = A(!1), [N, B] = A(pr), [S, w] = A(!1), j = F({ x: 0, moved: !1 }), T = F(void 0), $ = Q(() => {
    const L = c.current?.getBoundingClientRect(), ae = f.current?.getBoundingClientRect();
    if (!L || !ae || L.width <= ae.width) return N;
    const oe = {
      max: L.width - ae.width,
      direction: window.getComputedStyle(c.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (oe.max !== N.max || oe.direction !== N.direction) && B(oe), oe;
  }, [N]);
  Ye(() => {
    $();
  }), Ye(() => {
    if (typeof ResizeObserver > "u") return;
    const L = new ResizeObserver(() => $());
    return c.current && L.observe(c.current), () => L.disconnect();
  }, [$]);
  const C = i !== "idle", [P, Z] = A(C);
  P !== C && (Z(C), C || (p(0), w(!1))), q(
    () => () => window.clearTimeout(T.current),
    []
  );
  const V = () => {
    window.clearTimeout(T.current), x(!1), y(!1), w(!0), j.current.moved = !0;
    const L = $();
    p(L.max), n?.();
  }, D = () => {
    x(!0), T.current = window.setTimeout(() => {
      V();
    }, mr);
  }, O = () => {
    window.clearTimeout(T.current), x(!1);
  }, G = (L) => {
    a || i !== "idle" || ($(), j.current = { x: L.clientX, moved: !1 }, w(!1), g(!0), L.currentTarget.setPointerCapture?.(L.pointerId), D());
  }, I = (L) => {
    if (!b) return;
    const ae = L.clientX - j.current.x;
    Math.abs(ae) > ur && (j.current.moved = !0, O());
    const oe = N.direction === "rtl" ? -ae : ae, Gt = Math.min(Math.max(oe, 0), N.max);
    p(Gt);
  }, E = (L, ae) => {
    if (!b || (L.currentTarget.releasePointerCapture?.(L.pointerId), g(!1), O(), S)) return;
    const oe = N.max > 0 ? u / N.max : 0;
    ae && oe >= ft ? (p(N.max), V()) : (ae || (j.current.moved = !1), p(0));
  }, W = () => {
    if (j.current.moved) {
      j.current.moved = !1;
      return;
    }
    a || i !== "idle" || b || S || (O(), y(!0));
  }, he = (L) => {
    c.current = L, typeof d == "function" ? d(L) : d && (d.current = L);
  }, H = C || S ? N.max : u, R = N.max > 0 ? H / N.max : 0, se = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    i !== "idle" ? `mds-slide-confirm--${i}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    b ? "mds-slide-confirm--dragging" : "",
    k ? "mds-slide-confirm--holding" : "",
    !C && !S && R >= ft && N.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    r
  ].filter(Boolean).join(" "), Pe = {
    transform: `translateX(${(N.direction === "rtl" ? -1 : 1) * H}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: b || hr() ? "none" : "transform var(--mds-motion-standard-ms) var(--mds-motion-standard-ease)"
  };
  return /* @__PURE__ */ h(ne, { children: [
    /* @__PURE__ */ h(
      "button",
      {
        ref: he,
        type: "button",
        id: s,
        style: o,
        className: se,
        disabled: a,
        "aria-disabled": C || void 0,
        "aria-busy": i === "loading" || void 0,
        "aria-label": m("slide.srName", { label: e }),
        onClick: W,
        ...l,
        children: [
          /* @__PURE__ */ t(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - R, 0)) },
              children: e
            }
          ),
          /* @__PURE__ */ h(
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
                k ? /* @__PURE__ */ t("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ t("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                i === "loading" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : i === "done" ? /* @__PURE__ */ t("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ t(fe, { size: 24 }) }) : /* @__PURE__ */ t(Xe, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    v ? /* @__PURE__ */ t(
      at,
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
const Ho = [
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
  label: n,
  trailing: a,
  density: i = "regular",
  className: r,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = [
    "mds-surface",
    i === "list" ? "mds-surface--list" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { ref: d, id: s, style: o, className: c, ...l, children: [
    n || a ? /* @__PURE__ */ h("div", { className: "mds-surface-header", children: [
      n ? /* @__PURE__ */ t("h3", { className: "mds-surface-title", children: n }) : null,
      a ? /* @__PURE__ */ t("div", { className: "mds-surface-action", children: a }) : null
    ] }) : null,
    e
  ] });
}
const Mo = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list"
];
function bt({
  label: e,
  caption: n,
  value: a,
  onChange: i,
  placeholder: r,
  state: s = "idle",
  disabled: o = !1,
  optional: d = !1,
  className: l,
  id: c,
  style: f,
  ref: u,
  ...p
}) {
  const b = [
    "mds-field",
    "mds-text-field",
    s === "error" ? "mds-text-field--error" : "",
    o ? "mds-text-field--disabled mds-field--disabled" : "",
    l
  ].filter(Boolean).join(" "), g = c ? `${c}-input` : void 0;
  return /* @__PURE__ */ h("span", { ref: u, id: c, style: f, className: b, ...p, children: [
    /* @__PURE__ */ h("label", { className: "mds-text-field-label mds-type-label", htmlFor: g, children: [
      e,
      d ? /* @__PURE__ */ t("span", { className: "mds-text-field-optional mds-type-caption", children: m("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "input",
      {
        id: g,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: o,
        placeholder: r,
        "aria-label": c ? void 0 : e,
        "aria-invalid": s === "error" || void 0,
        onChange: (k) => i?.(k.target.value)
      }
    ),
    n ? /* @__PURE__ */ h("span", { className: s === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      s === "error" ? /* @__PURE__ */ t(et, { size: 14 }) : null,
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
function Ge(e) {
  let n = 0;
  return e.map((a) => {
    const i = Math.max(1, n + 1);
    return n = a.to ?? i, { ...a, from: i };
  });
}
const fr = /\D+/g;
function br(e) {
  const n = e.replace(fr, "");
  if (!n) return;
  const a = Number.parseInt(n, 10);
  return Number.isFinite(a) ? a : void 0;
}
function Co({
  label: e,
  unit: n,
  items: a,
  onChange: i,
  disabled: r = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: c,
  ...f
}) {
  const u = Ge(a), [p, b] = A(null), [g, k] = A(!1), [x, v] = A(""), [y, N] = A(""), [B, S] = A(void 0), [w, j] = A(!1), T = F(0), $ = p === "new" || typeof p == "number" && p === u.length - 1, C = p === "new" ? u.length > 0 && u[u.length - 1]?.to !== void 0 ? u[u.length - 1]?.to + 1 : 1 : typeof p == "number" ? u[p]?.from ?? 1 : 1, P = (H) => {
    const R = typeof H == "number" ? u[H] : void 0;
    v(R?.to !== void 0 ? String(R.to) : ""), N(R && R.price !== null && R.price !== void 0 ? String(R.price) : ""), S(void 0), j(!1), k(!1), b(H);
  }, Z = () => {
    b(null), k(!1);
  }, V = m(p === "new" ? "tier.addRow" : "tier.editRow"), D = () => {
    const H = br(x);
    return H === void 0 ? (S($ ? void 0 : m("tier.errorNeedEnd")), j(y === "" || Number(y) <= 0), { ok: !1 }) : H <= C ? (S(m("tier.errorBelow", { min: C })), j(y === "" || Number(y) <= 0), { ok: !1 }) : y === "" || Number(y) <= 0 ? (S(void 0), j(!0), { ok: !1 }) : (S(void 0), j(!1), { to: H, ok: !0 });
  }, O = () => {
    const { to: H, ok: R } = D();
    if (!R || p === null) return;
    const se = Number(y);
    let Se;
    p === "new" ? (T.current += 1, Se = [
      ...u,
      { value: `tier-${T.current}`, from: 1, to: H, price: se }
    ]) : Se = u.map((Pe, L) => L === p ? { ...Pe, to: H, price: se } : Pe), i?.(Ge(Se)), Z();
  }, G = () => {
    if (p === null || p === "new") return;
    const H = u.filter((R, se) => se !== p);
    i?.(Ge(H)), Z();
  }, I = (H) => H.to === void 0 ? m("tier.rangeUp", { from: H.from }) : `${m("tier.range", { from: H.from, to: H.to })} ${n}`, E = (H) => {
    const R = H.to === void 0 ? m("tier.srRangeUp", { from: H.from }) : `${m("tier.srRange", { from: H.from, to: H.to })} ${n}`, se = xe(H.price, { texts: U() }).aria;
    return m("tier.srRow", { range: R, price: se });
  }, W = u.length > 0 && u[u.length - 1]?.to === void 0, he = [
    "mds-price-tier",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    s !== "idle" ? `mds-price-tier--${s}` : "",
    r ? "mds-price-tier--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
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
        /* @__PURE__ */ t(an, { hidden: !1, children: s === "loading" ? /* @__PURE__ */ t("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map((H) => /* @__PURE__ */ h("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ t(z, { variant: "body" }),
          /* @__PURE__ */ t(z, { variant: "caption" })
        ] }, H)) }) : u.length === 0 ? /* @__PURE__ */ h(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: r,
            "aria-label": m("tier.addFirst"),
            onClick: () => P("new"),
            children: [
              /* @__PURE__ */ t(Me, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body", children: m("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ t(pe, { children: u.map((H, R) => /* @__PURE__ */ h(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row",
            disabled: r,
            "aria-label": E(H),
            "data-ds-check": R === 0 ? "price-tier-row" : void 0,
            onClick: () => P(R),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: I(H) }),
              /* @__PURE__ */ t(we, { value: H.price })
            ]
          },
          H.value
        )) }) }),
        s === "idle" && u.length > 0 && !W ? /* @__PURE__ */ t(
          re,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: r,
            leading: /* @__PURE__ */ t(Me, { size: 20 }),
            onPress: () => P("new"),
            children: m("tier.addRow")
          }
        ) : null,
        p !== null ? /* @__PURE__ */ t(
          K,
          {
            variant: "form",
            label: V,
            headerActions: p !== "new" ? /* @__PURE__ */ t(
              te,
              {
                label: m("tier.deleteRow"),
                onPress: () => k(!0),
                children: /* @__PURE__ */ t(ja, { size: 24 })
              }
            ) : void 0,
            onDismiss: Z,
            children: /* @__PURE__ */ h("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ t(
                ti,
                {
                  label: m("tier.price"),
                  value: y,
                  state: w ? "error" : "idle",
                  onChange: (H) => {
                    N(H), j(!1);
                  }
                }
              ),
              /* @__PURE__ */ t(
                bt,
                {
                  label: m("tier.from"),
                  value: String(C),
                  disabled: !0,
                  inputMode: "numeric"
                }
              ),
              /* @__PURE__ */ t(
                bt,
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
              /* @__PURE__ */ t(Fe, { label: m("tier.saveRow"), onPress: O })
            ] })
          }
        ) : null,
        g ? /* @__PURE__ */ t(
          at,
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
const jo = [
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
], gr = "—", kr = 3;
function xr({ item: e }) {
  return e.value === void 0 || e.value === null || e.value === "" ? /* @__PURE__ */ t("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: gr }) : typeof e.value == "string" || typeof e.value == "number" ? /* @__PURE__ */ t("dd", { className: "mds-key-value-value mds-type-body", children: /* @__PURE__ */ t("bdi", { dir: "auto", children: e.value }) }) : /* @__PURE__ */ t("dd", { className: "mds-key-value-value mds-type-body", children: e.value });
}
function Zo({
  items: e,
  state: n = "idle",
  className: a,
  id: i,
  style: r,
  ref: s,
  ...o
}) {
  const d = [
    "mds-key-value",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    n !== "idle" ? `mds-key-value--${n}` : "",
    a
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "dl",
    {
      ref: s,
      id: i,
      style: r,
      className: d,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "key-value-list",
      ...o,
      children: n === "loading" ? Array.from({ length: kr }, (l, c) => /* @__PURE__ */ h("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ t(z, { variant: "caption" }) }),
        /* @__PURE__ */ t("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ t(z, { variant: "body" }) })
      ] }, c)) : e.map((l, c) => /* @__PURE__ */ h(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": c === 0 ? "key-value-pair" : void 0,
          children: [
            /* @__PURE__ */ t("dt", { className: "mds-key-value-term mds-type-caption", children: l.label }),
            /* @__PURE__ */ t(xr, { item: l })
          ]
        },
        l.label
      ))
    }
  );
}
const $o = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
], Et = "—", vr = 3;
function Rt(e) {
  return typeof e == "number" ? !0 : vt(e) && e.type === we;
}
function yr(e) {
  const n = e.reduce((i, r) => Math.max(i, r.length), 0), a = [];
  for (let i = 0; i < n; i += 1) {
    let r = !0;
    for (const s of e) {
      const o = s[i];
      if (!(o == null || o === "") && !Rt(o)) {
        r = !1;
        break;
      }
    }
    a.push(r);
  }
  return a;
}
function Nr({ cell: e, numeric: n }) {
  const a = n ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return e == null || e === "" ? /* @__PURE__ */ t("td", { className: `${a} mds-data-table-cell--missing`, children: Et }) : typeof e == "number" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: e }) }) : typeof e == "string" ? /* @__PURE__ */ t("td", { className: a, children: /* @__PURE__ */ t("bdi", { dir: "auto", className: "mds-data-table-text", children: e }) }) : /* @__PURE__ */ t("td", { className: a, children: e });
}
function Vo({
  label: e,
  items: n,
  state: a = "idle",
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const [l, c] = A(!1), f = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    l ? "mds-data-table--scrolled" : "",
    i
  ].filter(Boolean).join(" "), u = n.length > 0, p = u ? n[0] : [], b = a === "loading" || a === "empty" ? [] : n.slice(1), g = yr(b), k = a === "empty" || a === "idle" && n.length <= 1, x = Math.max(p.length, 3), v = p.length > 0 ? p.length : 1, y = b.length > 0 && b[0].every((N) => Rt(N));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: f,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "data-table",
      ...d,
      children: /* @__PURE__ */ t(pe, { className: "mds-data-table-surface", children: /* @__PURE__ */ t(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (N) => c(N.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ h("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ t("caption", { className: "mds-visually-hidden", children: e }),
            u ? /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ t("tr", { children: p.map((N) => /* @__PURE__ */ t("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ t("bdi", { dir: "auto", children: String(N) }) }, String(N))) }) }) : null,
            /* @__PURE__ */ t("tbody", { children: a === "loading" ? Array.from({ length: vr }, (N, B) => /* @__PURE__ */ t("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: x }, (S, w) => /* @__PURE__ */ t("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ t(z, { variant: "body" }) }, w)) }, B)) : k ? /* @__PURE__ */ t("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ t(
              "td",
              {
                colSpan: v,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: Et
              }
            ) }) : b.map((N, B) => /* @__PURE__ */ t(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": B === 0 && y ? "data-table-row" : void 0,
                children: N.map((S, w) => /* @__PURE__ */ t(Nr, { cell: S, numeric: g[w] ?? !1 }, w))
              },
              `${B}-${N.map((S) => typeof S == "object" ? "" : String(S)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const Io = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function wr({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: i,
  children: r,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const f = $e(), u = [
    "mds-disclosure",
    a ? "mds-disclosure--open" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { ref: l, id: o, style: d, className: u, "data-ds-check": "disclosure", ...c, children: [
    /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        className: "mds-disclosure-head",
        "aria-expanded": a,
        "aria-controls": f,
        onClick: () => i?.(!a),
        children: [
          /* @__PURE__ */ t("span", { className: "mds-disclosure-title mds-type-body-strong", children: e }),
          n ? /* @__PURE__ */ t("span", { className: "mds-disclosure-count", children: n }) : null,
          /* @__PURE__ */ t("span", { className: "mds-disclosure-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Je, { size: 20 }) })
        ]
      }
    ),
    a ? /* @__PURE__ */ t("div", { className: "mds-disclosure-content", id: f, children: r }) : null
  ] });
}
const Fo = [
  "default",
  "closed",
  "open",
  "open-with-count"
], gt = 5, Ar = 3;
function Ot() {
  return /* @__PURE__ */ t("span", { className: "mds-activity-dot", "aria-hidden": "true" });
}
function kt({ events: e, keyPrefix: n }) {
  const a = [];
  let i;
  for (const r of e)
    a.push(r.day !== void 0 && r.day !== i), i = r.day;
  return /* @__PURE__ */ t(ne, { children: e.map((r, s) => /* @__PURE__ */ h(yt, { children: [
    a[s] ? /* @__PURE__ */ t("li", { className: "mds-activity-day mds-type-label-strong", children: r.day }) : null,
    /* @__PURE__ */ h(
      "li",
      {
        className: "mds-activity-item",
        "data-ds-check": s === 0 && n === "top" ? "activity-item" : void 0,
        children: [
          /* @__PURE__ */ t(Ot, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text mds-type-body", children: r.text }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time mds-type-caption", children: r.time })
        ]
      }
    )
  ] }, `${n}-${s}-${r.day ?? ""}`)) });
}
function Lo({
  items: e,
  state: n = "idle",
  className: a,
  id: i,
  style: r,
  ref: s,
  ...o
}) {
  const [d, l] = A(!1);
  if (n === "empty" || n === "idle" && e.length === 0)
    return null;
  const c = ["mds-activity-log", a].filter(Boolean).join(" "), f = n === "loading" ? [] : e.slice(0, gt), u = n === "loading" ? [] : e.slice(gt);
  return /* @__PURE__ */ h(
    "ol",
    {
      ref: s,
      id: i,
      style: r,
      className: c,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "activity-log",
      ...o,
      children: [
        n === "loading" ? Array.from({ length: Ar }, (p, b) => /* @__PURE__ */ h("li", { className: "mds-activity-item", "aria-hidden": "true", children: [
          /* @__PURE__ */ t(Ot, {}),
          /* @__PURE__ */ t("span", { className: "mds-activity-text", children: /* @__PURE__ */ t(z, { variant: "body" }) }),
          /* @__PURE__ */ t("span", { className: "mds-activity-time", children: /* @__PURE__ */ t(z, { variant: "caption" }) })
        ] }, b)) : /* @__PURE__ */ t(kt, { events: f, keyPrefix: "top" }),
        u.length > 0 ? /* @__PURE__ */ t("li", { className: "mds-activity-more", children: /* @__PURE__ */ t(
          wr,
          {
            label: m("activity.fullLog"),
            caption: String(u.length),
            selected: d,
            onChange: l,
            children: /* @__PURE__ */ t("ol", { className: "mds-activity-log mds-activity-log--rest", children: /* @__PURE__ */ t(kt, { events: u, keyPrefix: "rest" }) })
          }
        ) }) : null
      ]
    }
  );
}
const Do = [
  "default",
  "idle",
  "loading",
  "empty",
  "day-header",
  "full-log-disclosure"
];
function Sr({
  label: e,
  caption: n,
  onPress: a,
  children: i,
  className: r,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = i == null, { isPressed: f, pressProps: u } = M({ onPress: () => a?.(), disabled: c }), p = !c && a !== void 0, b = ["mds-section", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("section", { ref: d, id: s, style: o, className: b, ...l, children: [
    /* @__PURE__ */ h("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ t("h2", { className: "mds-section-title mds-type-title-section", children: e }),
      n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-section-count", children: n }) : null,
      p ? /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", f ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...u,
          children: [
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-label", children: m("button.all") }),
            /* @__PURE__ */ t(Xe, { size: 16, className: "mds-section-see-all-icon" })
          ]
        }
      ) : null
    ] }),
    i
  ] });
}
const Eo = [
  "default",
  "withCount",
  "withSeeAll",
  "empty"
];
function ue(e) {
  return e == null || typeof e == "boolean" ? "" : typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(ue).join(" ") : vt(e) ? ue(e.props.children) : "";
}
function Pr({
  item: e,
  disabled: n,
  onPress: a,
  probe: i
}) {
  const { isPressed: r, pressProps: s } = M({ onPress: () => a?.(e), disabled: n }), o = ["mds-linked-chip", r ? "mds-linked-chip--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      role: "link",
      className: o,
      "aria-label": ue(e.label),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      "data-ds-check": i ? "linked-chip" : void 0,
      ...s,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-chip-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-chip-label mds-type-label", children: e.label })
      ]
    }
  );
}
function Br({
  item: e,
  disabled: n,
  onPress: a,
  onLongPress: i
}) {
  const { isPressed: r, pressProps: s } = M({
    onPress: () => a?.(e),
    onLongPress: () => i?.(e),
    disabled: n
  }), o = ["mds-linked-row", r ? "mds-linked-row--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: o,
      "aria-label": ue(e.label),
      "data-ds-exempt": n ? void 0 : "",
      ...s,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-row-label mds-type-body", children: e.label }),
        e.trailing ? /* @__PURE__ */ t("span", { className: "mds-linked-row-status", children: e.trailing }) : null
      ]
    }
  );
}
function Hr({
  types: e,
  linkable: n,
  linked: a,
  onDismiss: i,
  onLink: r
}) {
  const [s, o] = A(e[0]?.value ?? ""), [d, l] = A(""), c = d.trim().toLowerCase(), f = n.filter((u) => e.length > 0 && s !== "" && u.mode !== void 0 && u.mode !== s ? !1 : c === "" || ue(u.label).toLowerCase().includes(c));
  return /* @__PURE__ */ t(K, { label: m("linked.add"), onDismiss: i, children: /* @__PURE__ */ h("div", { className: "mds-linked-sheet", children: [
    e.length > 0 ? /* @__PURE__ */ t(
      nt,
      {
        leading: e.map((u) => ({ value: u.value, label: u.label })),
        value: s,
        onChange: o,
        label: m("linked.types")
      }
    ) : null,
    n.length >= 6 ? /* @__PURE__ */ t(
      Ct,
      {
        label: m("linked.add"),
        placeholder: m("search.in", { area: m("linked.section") }),
        value: d,
        onChange: l
      }
    ) : null,
    f.length === 0 ? /* @__PURE__ */ t("p", { className: "mds-linked-empty mds-type-body", children: m("linked.nothing") }) : /* @__PURE__ */ t("div", { className: "mds-linked-candidates", role: "list", "aria-label": m("linked.add"), children: f.map((u) => /* @__PURE__ */ t(yt, { children: /* @__PURE__ */ t(
      Mr,
      {
        item: u,
        linked: a.some((p) => p.value === u.value),
        onPick: () => r(u)
      }
    ) }, u.value)) })
  ] }) });
}
function Mr({
  item: e,
  linked: n,
  onPick: a
}) {
  const { isPressed: i, pressProps: r } = M({ onPress: a }), s = [
    "mds-linked-row",
    "mds-linked-candidate",
    i ? "mds-linked-row--pressed" : "",
    n ? "mds-linked-candidate--linked" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: s,
      "aria-label": ue(e.label),
      "aria-disabled": n || void 0,
      "data-ds-exempt": n ? void 0 : "",
      ...r,
      children: [
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-linked-row-label mds-type-body", children: e.label }),
        n ? /* @__PURE__ */ t("span", { className: "mds-linked-candidate-mark mds-type-caption", children: m("linked.linked") }) : null
      ]
    }
  );
}
function Tr({
  item: e,
  onDismiss: n,
  onUnlink: a
}) {
  return /* @__PURE__ */ t(K, { label: ue(e.label), onDismiss: n, children: /* @__PURE__ */ t("div", { className: "mds-linked-menu", role: "menu", "aria-label": m("linked.unlink"), children: /* @__PURE__ */ t(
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
function Ro({
  items: e,
  size: n = "sm",
  types: a = [],
  linkable: i = [],
  onPress: r,
  onChange: s,
  disabled: o,
  className: d,
  id: l,
  style: c,
  ref: f,
  ...u
}) {
  const [p, b] = A(!1), [g, k] = A(null);
  if (n === "sm" && e.length === 0)
    return null;
  const x = [
    "mds-linked",
    /* Full literals (not a template) so the registry knows both roots. */
    n === "md" ? "mds-linked--md" : "mds-linked--sm",
    d
  ].filter(Boolean).join(" ");
  return n === "sm" ? /* @__PURE__ */ t(
    "div",
    {
      ref: f,
      id: l,
      style: c,
      className: x,
      "data-ds-check": "linked-objects",
      ...u,
      children: /* @__PURE__ */ t("div", { className: "mds-linked-scroll", role: "list", "aria-label": m("linked.section"), children: e.map((v, y) => /* @__PURE__ */ t(
        Pr,
        {
          item: v,
          disabled: o,
          onPress: r,
          probe: y === 0
        },
        v.value
      )) })
    }
  ) : /* @__PURE__ */ h(
    "div",
    {
      ref: f,
      id: l,
      style: c,
      className: x,
      "data-ds-check": "linked-objects",
      ...u,
      children: [
        e.length > 0 ? /* @__PURE__ */ t(Sr, { label: m("linked.section"), caption: e.length, children: /* @__PURE__ */ t(pe, { children: e.map((v) => /* @__PURE__ */ t(
          Br,
          {
            item: v,
            disabled: o,
            onPress: r,
            onLongPress: k
          },
          v.value
        )) }) }) : null,
        /* @__PURE__ */ t("div", { className: "mds-linked-add", children: /* @__PURE__ */ t(
          re,
          {
            variant: "secondary",
            size: "sm",
            leading: /* @__PURE__ */ t(Ga, { size: 20 }),
            disabled: o,
            "data-ds-exempt": o ? void 0 : "",
            onPress: () => b(!0),
            children: m("linked.add")
          }
        ) }),
        p ? /* @__PURE__ */ t(
          Hr,
          {
            types: a,
            linkable: i,
            linked: e,
            onDismiss: () => b(!1),
            onLink: (v) => {
              b(!1), s?.([...e, v]);
            }
          }
        ) : null,
        g ? /* @__PURE__ */ t(
          Tr,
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
const Oo = [
  "default",
  "idle",
  "empty",
  "chips-row",
  "section-rows",
  "link-sheet",
  "actions-menu"
], Cr = {
  offline: Mt,
  locked: He,
  info: Kn
};
function jr({
  tone: e,
  label: n,
  trailing: a,
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const l = Cr[e];
  return /* @__PURE__ */ h(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: ["mds-inline-banner", `mds-inline-banner--${e}`, i].filter(Boolean).join(" "),
      role: "status",
      ...d,
      children: [
        /* @__PURE__ */ t(l, {}),
        /* @__PURE__ */ t("span", { className: "mds-inline-banner-text", children: n }),
        a ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: a }) : null
      ]
    }
  );
}
const zo = ["offline", "locked", "info", "withAction"];
function Zr({
  label: e,
  caption: n,
  leading: a,
  onRetry: i,
  state: r = "idle",
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const f = ["mds-error", s].filter(Boolean).join(" ");
  return n !== void 0 ? /* @__PURE__ */ t(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: f,
      "data-ds-check": "error-state",
      ...c,
      children: /* @__PURE__ */ t(
        jr,
        {
          tone: "locked",
          label: `${m("errorState.updateFailed")} · ${n}`,
          trailing: i ? /* @__PURE__ */ t(
            re,
            {
              variant: "text",
              size: "sm",
              loading: r === "loading",
              "data-ds-exempt": r === "loading" ? void 0 : "",
              onPress: i,
              children: m("errorState.retry")
            }
          ) : void 0
        }
      )
    }
  ) : /* @__PURE__ */ h(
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
        /* @__PURE__ */ t("span", { className: "mds-error-icon", "aria-hidden": "true", children: a ?? /* @__PURE__ */ t(Mt, { size: 24 }) }),
        /* @__PURE__ */ t("p", { className: "mds-error-sentence", children: e ?? m("errorState.offline") }),
        i ? /* @__PURE__ */ t("div", { className: "mds-error-action", children: /* @__PURE__ */ t(
          re,
          {
            variant: "secondary",
            leading: /* @__PURE__ */ t(Ht, { size: 20 }),
            loading: r === "loading",
            onPress: i,
            children: m("errorState.retry")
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
function $r({
  label: e,
  leading: n,
  className: a,
  id: i,
  style: r,
  ref: s,
  ...o
}) {
  return /* @__PURE__ */ h(
    "div",
    {
      ref: s,
      id: i,
      style: r,
      className: ["mds-permission", a].filter(Boolean).join(" "),
      "data-ds-check": "permission-notice",
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-permission-icon", "aria-hidden": "true", children: n ?? /* @__PURE__ */ t(He, { size: 20 }) }),
        /* @__PURE__ */ t("p", { className: "mds-permission-sentence", children: e ?? m("permissionNotice.sentence") })
      ]
    }
  );
}
const Go = [
  "default",
  "inSurface"
];
function Yo({
  label: e,
  leading: n,
  value: a,
  trailing: i,
  state: r = "idle",
  onRetry: s,
  headerActions: o,
  onDismiss: d,
  children: l,
  className: c,
  id: f,
  style: u,
  ref: p,
  ...b
}) {
  const g = F(null);
  q(() => {
    if (r !== "idle") return;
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
  }, [r]);
  const k = ["mds-object-sheet", c].filter(Boolean).join(" ");
  return r === "error" ? /* @__PURE__ */ t(
    K,
    {
      label: e,
      onDismiss: d,
      className: k,
      id: f,
      style: u,
      ref: p,
      "data-ds-check": "object-sheet",
      ...b,
      children: /* @__PURE__ */ t(Zr, { onRetry: s })
    }
  ) : r === "loading" ? /* @__PURE__ */ h(
    K,
    {
      label: e,
      onDismiss: d,
      className: k,
      id: f,
      style: u,
      ref: p,
      "data-ds-check": "object-sheet",
      ...b,
      children: [
        /* @__PURE__ */ h("div", { className: "mds-object-header mds-object-header--loading", "aria-busy": "true", children: [
          /* @__PURE__ */ t(z, { variant: "mark" }),
          /* @__PURE__ */ h("div", { className: "mds-object-header-main", children: [
            /* @__PURE__ */ t(z, { variant: "body" }),
            /* @__PURE__ */ t(z, { variant: "caption" })
          ] })
        ] }),
        /* @__PURE__ */ t(pe, { "aria-busy": "true", children: /* @__PURE__ */ h("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(z, { variant: "body" }),
          /* @__PURE__ */ t(z, { variant: "body" }),
          /* @__PURE__ */ t(z, { variant: "caption" })
        ] }) }),
        /* @__PURE__ */ t(pe, { "aria-busy": "true", children: /* @__PURE__ */ h("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ t(z, { variant: "body" }),
          /* @__PURE__ */ t(z, { variant: "caption" })
        ] }) })
      ]
    }
  ) : /* @__PURE__ */ t(
    K,
    {
      label: e,
      header: /* @__PURE__ */ h("div", { className: "mds-object-header", children: [
        /* @__PURE__ */ t("span", { className: "mds-object-header-mark", ref: g, children: n }),
        /* @__PURE__ */ t("h2", { className: "mds-object-header-title mds-type-title-section", children: e }),
        /* @__PURE__ */ h("div", { className: "mds-object-header-meta", children: [
          a,
          i
        ] })
      ] }),
      headerActions: o,
      onDismiss: d,
      className: k,
      id: f,
      style: u,
      ref: p,
      "data-ds-check": "object-sheet",
      ...b,
      children: r === "locked" ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        /* @__PURE__ */ t(pe, { children: /* @__PURE__ */ t($r, {}) })
      ) : l
    }
  );
}
const qo = [
  "default",
  "loading",
  "error",
  "locked",
  "with-track",
  "with-actions"
];
function Vr({
  size: e = "md",
  state: n = "loading",
  onRetry: a,
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const l = [
    "mds-google-slot",
    e === "sm" ? "mds-google-slot--sm" : "mds-google-slot--md",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: l,
      "data-ds-check": "google-slot",
      "aria-busy": n === "busy" || n === "loading" ? "true" : void 0,
      ...d,
      children: [
        /* @__PURE__ */ h("div", { className: "mds-google-slot-box", children: [
          /* @__PURE__ */ t("div", { className: "mds-google-slot-container", children: n === "loading" ? /* @__PURE__ */ t(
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
            /* @__PURE__ */ t("span", { className: "mds-google-slot-guard", "aria-hidden": "true" })
          ) : null
        ] }),
        n === "error" ? (
          /* §1.25-4/7: the failure line — announced immediately. With
             onRetry the line itself carries the retry (the press rides
             the plain click — Google's own button owns the gesture
             contract above). */
          a ? /* @__PURE__ */ h("button", { type: "button", className: "mds-google-slot-error mds-google-slot-error--button", role: "alert", onClick: a, children: [
            /* @__PURE__ */ t(qe, { size: 16 }),
            /* @__PURE__ */ t("span", { children: m("googleSlot.error") })
          ] }) : /* @__PURE__ */ h("p", { className: "mds-google-slot-error", role: "alert", children: [
            /* @__PURE__ */ t(qe, { size: 16 }),
            /* @__PURE__ */ t("span", { children: m("googleSlot.error") })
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
  size: e = "md",
  className: n,
  id: a,
  style: i,
  ref: r,
  ...s
}) {
  const o = [
    "mds-locked",
    e === "sm" ? "mds-locked--sm" : "mds-locked--md",
    n
  ].filter(Boolean).join(" ");
  return e === "sm" ? /* @__PURE__ */ h(
    "div",
    {
      ref: r,
      id: a,
      style: i,
      className: o,
      role: "img",
      "aria-label": m("lockedDetails.srCompact"),
      "data-ds-check": "locked-details",
      ...s,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--price", "aria-hidden": "true" }),
        /* @__PURE__ */ t(He, { size: 16, className: "mds-locked-icon" })
      ]
    }
  ) : /* @__PURE__ */ h(
    "div",
    {
      ref: r,
      id: a,
      style: i,
      className: o,
      "data-ds-check": "locked-details",
      ...s,
      children: [
        /* @__PURE__ */ h("div", { className: "mds-locked-shapes", "aria-hidden": "true", children: [
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--price" }),
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ h("span", { className: "mds-locked-buttons", children: [
            /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--button" }),
            /* @__PURE__ */ t("span", { className: "mds-locked-shape mds-locked-shape--button" })
          ] })
        ] }),
        /* @__PURE__ */ h("div", { className: "mds-locked-over", children: [
          /* @__PURE__ */ t(He, { size: 20, className: "mds-locked-icon" }),
          /* @__PURE__ */ t("p", { className: "mds-locked-sentence", children: m("lockedDetails.sentence") }),
          /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: m("lockedDetails.srFull") }),
          /* @__PURE__ */ t("div", { className: "mds-locked-slot", children: /* @__PURE__ */ t(Vr, {}) })
        ] })
      ]
    }
  );
}
const Ko = [
  "default",
  "compact"
];
function Qo({
  leading: e,
  value: n,
  onChange: a,
  disabled: i = !1,
  label: r,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const f = (u) => {
    const p = n.includes(u) ? n.filter((b) => b !== u) : [...n, u];
    a(p);
  };
  return /* @__PURE__ */ t(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: ["mds-filter-chips", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": r,
      ...c,
      children: e.map((u) => /* @__PURE__ */ t(
        Ir,
        {
          chip: u,
          selected: n.includes(u.value),
          disabled: i || u.disabled === !0,
          onToggle: f
        },
        u.value
      ))
    }
  );
}
function Ir({
  chip: e,
  selected: n,
  disabled: a,
  onToggle: i
}) {
  const { isPressed: r, pressProps: s } = M({ onPress: () => i(e.value), disabled: a }), o = [
    "mds-filter-chip",
    n ? "mds-filter-chip--selected" : "",
    r ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      className: o,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        n ? /* @__PURE__ */ t(fe, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
      ]
    }
  );
}
const Xo = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips"
];
function Jo({ children: e, className: n, id: a, style: i, ref: r, ...s }) {
  return /* @__PURE__ */ t(
    "div",
    {
      ref: r,
      id: a,
      style: i,
      className: ["mds-well", n].filter(Boolean).join(" "),
      ...s,
      children: e
    }
  );
}
const ed = [
  "default",
  "inSurface"
], Ze = 80, zt = de.size["dot-signal"] / 2, Fr = de.border["signal-line"], be = zt + Fr / 2;
function Lr(e, n) {
  const a = e.length, i = Math.min(...e), s = Math.max(...e) - i, o = (c) => a === 1 ? Ze - be : be + c / (a - 1) * (Ze - 2 * be), d = (c) => s === 0 ? n / 2 : be + (1 - (c - i) / s) * (n - 2 * be);
  return { points: e.map((c, f) => `${o(f).toFixed(2)},${d(c).toFixed(2)}`).join(" "), endX: o(a - 1), endY: d(e[a - 1]) };
}
function _t({
  values: e,
  lineClassName: n,
  dotClassName: a,
  hidden: i = !1,
  height: r,
  fullWidth: s = !1
}) {
  const o = r ?? de.size["sparkline-height"], d = !i && e.length >= 1 ? Lr(e, o) : null;
  return /* @__PURE__ */ h(
    "svg",
    {
      viewBox: `0 0 ${Ze} ${o}`,
      width: s ? "100%" : Ze,
      height: o,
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
              strokeWidth: de.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ t("circle", { className: a, cx: d.endX, cy: d.endY, r: zt }) : null
      ]
    }
  );
}
function td({
  leading: e,
  label: n,
  state: a = !1,
  caption: i,
  value: r,
  trailing: s,
  draft: o,
  tone: d = "start",
  onPress: l,
  disabled: c = !1,
  className: f,
  id: u,
  style: p,
  ref: b,
  ...g
}) {
  const { isPressed: k, pressProps: x } = M({ onPress: () => l?.(), disabled: c }), { hidden: v } = le(), y = o !== void 0, N = r != null && typeof r != "string", B = r === void 0 ? U().missingGlyph : N ? r : v && y ? U().hiddenGlyph : r, S = [
    "mds-tile",
    `mds-tile--${d}`,
    k ? "mds-tile--pressed" : "",
    c ? "mds-tile--disabled" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      ref: b,
      id: u,
      style: p,
      type: "button",
      className: S,
      disabled: c,
      "data-ds-exempt": c ? void 0 : "",
      ...x,
      ...g,
      children: [
        /* @__PURE__ */ h("span", { className: "mds-tile-header", children: [
          e ? /* @__PURE__ */ t("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: e }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ t("span", { className: "mds-tile-dot", role: "img", "aria-label": i ?? "" }) : null
        ] }),
        /* @__PURE__ */ h("span", { className: "mds-tile-content", children: [
          o ? /* @__PURE__ */ t("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
            _t,
            {
              values: o,
              hidden: v,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tile-value", children: N ? B : /* @__PURE__ */ t("bdi", { dir: "ltr", children: B }) }),
          s ? /* @__PURE__ */ t("span", { className: "mds-tile-line mds-type-caption", children: s }) : null
        ] })
      ]
    }
  );
}
const nd = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function Dr(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function Er({ value: e }) {
  const { hidden: n } = le(), i = e === void 0 ? U().missingGlyph : n ? U().hiddenGlyph : null, { whole: r, cents: s } = Dr(e ?? U().missingGlyph), d = (e ?? "").length > 9 ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero";
  return /* @__PURE__ */ t("span", { className: `mds-hero-value ${d}`, children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: i !== null ? /* @__PURE__ */ t("span", { className: "mds-hero-value-glyph", children: i }) : /* @__PURE__ */ h(ne, { children: [
    /* @__PURE__ */ t("span", { className: "mds-hero-value-whole", children: r }),
    s ? /* @__PURE__ */ t("span", { className: "mds-hero-value-cents", children: s }) : null
  ] }) }) });
}
function Rr({ values: e }) {
  const { hidden: n } = le();
  return /* @__PURE__ */ t("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
    _t,
    {
      values: e,
      hidden: n,
      height: de.size["hero-sparkline-height"],
      fullWidth: !0,
      lineClassName: "mds-hero-sparkline-line",
      dotClassName: "mds-hero-sparkline-dot"
    }
  ) });
}
function ad({
  label: e,
  value: n,
  trailing: a,
  direction: i,
  debt: r,
  draft: s,
  onDismiss: o,
  onChange: d,
  className: l,
  id: c,
  style: f,
  ref: u,
  ...p
}) {
  const { isPressed: b, pressProps: g } = M({ onPress: () => o?.() }), { hidden: k } = le(), x = k && n !== void 0, v = ["mds-hero-surface", l].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("section", { ref: u, id: c, style: f, className: v, ...p, children: [
    /* @__PURE__ */ h("header", { className: "mds-hero-header", children: [
      /* @__PURE__ */ t("span", { className: "mds-hero-label", children: e }),
      /* @__PURE__ */ t(Wa, { className: "mds-hero-toggle", onChange: d })
    ] }),
    /* @__PURE__ */ h("p", { className: "mds-hero-amount", children: [
      /* @__PURE__ */ h("span", { className: "mds-hero-visual", "aria-hidden": x || void 0, children: [
        /* @__PURE__ */ t(Er, { value: n }),
        a && n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-hero-unit", children: a }) : null
      ] }, x ? "hidden" : "shown"),
      x ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: U().hidden }) : null
    ] }),
    i || r ? (
      /* 1.7 ت2.3: ONE line — the diff, then « · », then the source link
          at the line's end (they used to be two stacked lines with the
          source under the sparkline). */
      /* @__PURE__ */ h("p", { className: "mds-hero-line", children: [
        i ? /* @__PURE__ */ t("span", { className: "mds-hero-diff", children: i }) : null,
        i && r ? /* @__PURE__ */ t("span", { className: "mds-hero-line-sep", "aria-hidden": "true", children: "·" }) : null,
        r ? /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: ["mds-hero-source", b ? "mds-hero-source--pressed" : ""].filter(Boolean).join(" "),
            "data-ds-exempt": "",
            ...g,
            children: r
          }
        ) : null
      ] })
    ) : null,
    s ? /* @__PURE__ */ t(Rr, { values: s }) : null
  ] });
}
const id = [
  "default",
  "withCents",
  "missing",
  "longNumber",
  "noDiff",
  "withSparkline"
];
function rd({
  leading: e,
  tone: n,
  label: a,
  caption: i,
  value: r,
  state: s,
  href: o,
  children: d,
  onPress: l,
  disabled: c = !1,
  className: f,
  id: u,
  style: p,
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
  return /* @__PURE__ */ h("div", { ref: b, id: u, style: p, className: ["mds-object-card-wrap", c ? "mds-object-card-wrap--disabled" : "", f].filter(Boolean).join(" "), ...g, children: [
    /* @__PURE__ */ h(
      N,
      {
        className: B,
        href: o,
        type: N === "button" ? "button" : void 0,
        disabled: N === "button" ? c : void 0,
        ...v ? x : {},
        children: [
          /* @__PURE__ */ h("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ t(Le, { size: "lg", tone: n, value: typeof e == "string" ? e : a, children: typeof e == "string" ? void 0 : e }),
            s ? /* @__PURE__ */ t("span", { className: "mds-object-card-state", children: s }) : null
          ] }),
          /* @__PURE__ */ h("span", { className: "mds-object-card-body", children: [
            /* @__PURE__ */ t("span", { className: "mds-object-card-title", children: a }),
            i ? /* @__PURE__ */ t("span", { className: "mds-object-card-caption mds-type-caption", children: i }) : null,
            r !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-object-card-value mds-type-amount-row", children: typeof r == "string" ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: r }) : (
              /* A Money node renders itself (its own isolation, sign,
                 unit and hidden-amounts behaviour) — never re-wrapped. */
              r
            ) }) : null
          ] })
        ]
      }
    ),
    y ? /* @__PURE__ */ t("span", { className: "mds-object-card-action", children: d }) : null
  ] });
}
const sd = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function Or(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function zr({
  label: e,
  size: n = "lg",
  value: a,
  trailing: i,
  direction: r,
  debt: s,
  onDismiss: o,
  loading: d = !1,
  className: l,
  id: c,
  style: f,
  ref: u,
  ...p
}) {
  const { isPressed: b, pressProps: g } = M({ onPress: () => o?.() }), { hidden: k } = le(), x = k && a !== void 0 && a !== null && !d, { whole: v, cents: y } = Or(x ? "—" : a ?? "—"), N = ["mds-metric", l].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("div", { ref: u, id: c, style: f, className: N, ...p, children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-label mds-type-label", children: e }),
    /* @__PURE__ */ t("p", { className: "mds-metric-amount", children: d ? /* @__PURE__ */ t("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : x ? /* @__PURE__ */ h(ne, { children: [
      /* @__PURE__ */ h(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero mds-metric-value--hidden",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          "data-ds-check": "amount-hidden",
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ t("bdi", { dir: "ltr", children: /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: U().hiddenGlyph }) }),
            i ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: i }) : null
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: U().hidden })
    ] }) : /* @__PURE__ */ h(ne, { children: [
      /* @__PURE__ */ t(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          children: /* @__PURE__ */ h("bdi", { dir: "ltr", children: [
            /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: v }),
            y ? /* @__PURE__ */ t("span", { className: "mds-metric-value-cents", children: y }) : null
          ] })
        }
      ),
      i ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: i }) : null
    ] }) }),
    r && !d ? /* @__PURE__ */ t("p", { className: "mds-metric-diff", children: r }) : null,
    s && !d ? /* @__PURE__ */ t(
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
const od = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function dd({ size: e, ...n }) {
  return /* @__PURE__ */ t(zr, { ...n, size: "sm", className: ["mds-metric-small", n.className].filter(Boolean).join(" ") });
}
const ld = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function cd({
  selected: e = !1,
  onPress: n,
  onLongPress: a,
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const { isPressed: l, pressProps: c } = M({ onPress: n, onLongPress: a }), f = m(e ? "sr.askUnread" : "sr.ask"), u = ["mds-ask-button", l ? "mds-ask-button--pressed" : "", i].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      ref: o,
      id: r,
      style: s,
      type: "button",
      className: u,
      "aria-label": f,
      ...d,
      ...c,
      children: [
        /* @__PURE__ */ t(hn, { size: 28 }),
        e ? /* @__PURE__ */ t("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const md = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "longPressRecording"
];
function ud({
  value: e = 0,
  label: n,
  onPress: a,
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const { isPressed: l, pressProps: c } = M({ onPress: a }), f = wt(e, Nt.unread), u = n ?? (e > 0 ? m("sr.notificationsCount", { counted: f }) : m("sr.notifications")), p = [
    "mds-notifications-button",
    l ? "mds-notifications-button--pressed" : "",
    e > 0 ? "mds-notifications-button--unread" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      ref: o,
      id: r,
      style: s,
      type: "button",
      className: p,
      "aria-label": u,
      ...d,
      ...c,
      children: [
        /* @__PURE__ */ t(vn, {}),
        e > 0 ? /* @__PURE__ */ t("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const hd = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
];
function pd({
  label: e,
  caption: n,
  locked: a = !1,
  onPress: i,
  className: r,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const { isPressed: c, pressProps: f } = M({ onPress: i }), u = [
    "mds-project-switcher",
    c ? "mds-project-switcher--pressed" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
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
        /* @__PURE__ */ t(Le, { size: "sm", variant: "canvas", value: e }),
        /* @__PURE__ */ h("span", { className: "mds-project-switcher-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-project-switcher-name mds-type-body-strong", children: e }),
          n ? /* @__PURE__ */ t("span", { className: "mds-project-switcher-role", children: n }) : null
        ] }),
        a ? null : /* @__PURE__ */ t(Je, { className: "mds-project-switcher-caret" })
      ]
    }
  );
}
const fd = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret"
];
function bd({
  leading: e,
  trailing: n,
  caption: a = !1,
  label: i,
  className: r,
  id: s,
  style: o,
  ref: d,
  children: l,
  ...c
}) {
  const f = [
    "mds-context-bar",
    a ? "mds-context-bar--scrolled" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: f,
      role: "banner",
      "aria-label": i,
      ...c,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-context-bar-start", children: e ?? l }),
        /* @__PURE__ */ t("div", { className: "mds-context-bar-end", children: n })
      ]
    }
  );
}
const gd = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled"
];
function kd({
  label: e,
  selected: n = !1,
  leading: a,
  onPress: i,
  className: r,
  ref: s,
  ...o
}) {
  const { isPressed: d, pressProps: l } = M({ onPress: i }), c = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    d ? "mds-tab--pressed" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "button",
    {
      ref: s,
      type: "button",
      role: "tab",
      className: c,
      "aria-selected": n,
      "aria-current": n ? "page" : void 0,
      tabIndex: n ? 0 : -1,
      ...o,
      ...l,
      children: [
        a ? /* @__PURE__ */ t("span", { className: "mds-tab-icon", "aria-hidden": "true", children: a }) : null,
        /* @__PURE__ */ t("span", { className: "mds-tab-label", children: e })
      ]
    }
  );
}
function xd({
  children: e,
  value: n,
  onChange: a,
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const l = qt.toArray(e), c = l.some(
    (u) => u && typeof u == "object" && "props" in u && u.props.selected !== void 0
  ), f = n ?? 0;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: ["mds-tab-bar", i].filter(Boolean).join(" "),
      role: "tablist",
      ...d,
      children: l.map((u, p) => {
        if (u && typeof u == "object" && "props" in u) {
          const b = u.props, g = c ? b.selected === !0 : p === f;
          return {
            ...u,
            props: { ...b, selected: g, onPress: () => {
              b.onPress?.(), a?.(p);
            } }
          };
        }
        return u;
      })
    }
  );
}
const vd = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function yd({
  label: e,
  leading: n,
  caption: a = !1,
  trailing: i,
  className: r,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h("header", { ref: d, id: s, style: o, className: c, ...l, children: [
    n,
    /* @__PURE__ */ t("h1", { className: "mds-page-header-title", children: e }),
    i ? /* @__PURE__ */ t("div", { className: "mds-page-header-end", children: i }) : null
  ] });
}
const Nd = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], _r = {
  draft: m("saveState.draft"),
  sending: m("saveState.sending"),
  saved: m("saveState.saved"),
  failed: m("saveState.failed")
};
function wd({
  saveState: e,
  className: n,
  id: a,
  style: i,
  ref: r,
  ...s
}) {
  const o = Pt(e === "sending"), d = [
    "mds-save-state",
    `mds-save-state--${e}`,
    e === "sending" && !o ? "mds-save-state--pending-delay" : "",
    n
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ h(
    "span",
    {
      ref: r,
      id: a,
      style: i,
      className: d,
      role: e === "failed" ? "alert" : void 0,
      "aria-busy": e === "sending" || void 0,
      ...s,
      children: [
        e === "draft" ? /* @__PURE__ */ t(Gn, { size: 14 }) : e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ t(Bt, { size: 14 }) }) : e === "failed" ? /* @__PURE__ */ t(et, { size: 14 }) : null,
        /* @__PURE__ */ t("span", { className: "mds-save-state-text", children: _r[e] }),
        e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: m("sr.saveSaved") }) : null,
        e === "failed" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: m("sr.saveFailed") }) : null
      ]
    }
  );
}
const Ad = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function Sd({
  label: e,
  trailing: n,
  onDismiss: a,
  className: i,
  id: r,
  style: s,
  ref: o,
  ...d
}) {
  const l = F(null), c = F(0), f = F(0), u = n ? 5e3 : 3e3;
  q(() => (c.current = u, f.current = Date.now(), l.current = window.setTimeout(() => a?.(), u), () => {
    l.current && window.clearTimeout(l.current), l.current = null;
  }), [e, u]);
  const p = () => {
    l.current && (window.clearTimeout(l.current), l.current = null, c.current -= Date.now() - f.current);
  }, b = () => {
    l.current || (f.current = Date.now(), l.current = window.setTimeout(() => a?.(), Math.max(0, c.current)));
  };
  return /* @__PURE__ */ h(
    "div",
    {
      ref: o,
      id: r,
      style: s,
      className: ["mds-toast", i].filter(Boolean).join(" "),
      role: "status",
      onFocus: p,
      onBlur: b,
      ...d,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-toast-text", children: e }),
        n ? /* @__PURE__ */ t("span", { className: "mds-toast-action", children: n }) : null
      ]
    }
  );
}
const Pd = ["default", "withAction", "focusedPaused"];
export {
  Fe as ActionBar,
  eo as ActionBarStates,
  Lo as ActivityLog,
  Do as ActivityLogStates,
  ti as AmountField,
  Gs as AmountFieldStates,
  Ys as AmountKeypad,
  qs as AmountKeypadStates,
  an as AmountVisibilityProvider,
  Wa as AmountVisibilityToggle,
  Is as AmountVisibilityToggleStates,
  An as AmountsHiddenIcon,
  Nn as AmountsShownIcon,
  bs as AppointmentIcon,
  cd as AskButton,
  md as AskButtonStates,
  hn as AskSymbolIcon,
  Pn as BackIcon,
  ka as BackspaceIcon,
  re as Button,
  Js as ButtonStates,
  Tt as CalendarIcon,
  Pa as CameraIcon,
  Bs as ChartIcon,
  Fs as Checkbox,
  Ls as CheckboxStates,
  Ne as ClearIcon,
  Aa as ClockIcon,
  Tn as CloseIcon,
  at as ConfirmSheet,
  yo as ConfirmSheetStates,
  bd as ContextBar,
  gd as ContextBarStates,
  ia as DangerIcon,
  Vo as DataTable,
  Io as DataTableStates,
  io as DatePicker,
  ro as DatePickerStates,
  so as DateQuickChips,
  oo as DateQuickChipsStates,
  us as DebtIcon,
  os as DeltaDownIcon,
  ss as DeltaUpIcon,
  wr as Disclosure,
  Fo as DisclosureStates,
  Gn as DraftIcon,
  mo as DurationPicker,
  uo as DurationPickerStates,
  Ri as EmptyState,
  ho as EmptyStateStates,
  ea as EntityApprovedIcon,
  Le as EntityMark,
  po as EntityMarkStates,
  na as EntityPendingIcon,
  Zr as ErrorState,
  _o as ErrorStatesStates,
  Je as ExpandIcon,
  qe as FieldErrorIcon,
  Ts as FileIcon,
  Qo as FilterChips,
  Xo as FilterChipsStates,
  Xe as ForwardIcon,
  ls as FundBankIcon,
  ds as FundCashIcon,
  xo as FundPicker,
  vo as FundPickerStates,
  cs as FundWalletIcon,
  Vr as GoogleSignInSlot,
  Uo as GoogleSignInSlotStates,
  ad as HeroSurface,
  id as HeroSurfaceStates,
  te as IconButton,
  Qs as IconButtonStates,
  Kn as InfoIcon,
  jr as InlineBanner,
  zo as InlineBannerStates,
  ps as JobFailedIcon,
  Zo as KeyValueList,
  $o as KeyValueListStates,
  rn as LONG_PRESS_MS,
  Xr as LayersProvider,
  Ga as LinkIcon,
  Ro as LinkedObjects,
  Oo as LinkedObjectsStates,
  Wo as LockedDetails,
  Ko as LockedDetailsStates,
  He as LockedIcon,
  As as MapPinIcon,
  zr as Metric,
  dd as MetricSmall,
  ld as MetricSmallStates,
  od as MetricStates,
  Ha as MicIcon,
  ya as MinusIcon,
  we as Money,
  Vs as MoneyStates,
  mi as MonthGrid,
  Xs as MonthGridStates,
  Ft as MonthSheet,
  Xn as MoreIcon,
  vs as MovementInIcon,
  ys as MovementOutIcon,
  Us as MovementTypeControl,
  Ws as MovementTypeControlStates,
  is as NavDeliveryIcon,
  ns as NavFinanceIcon,
  rs as NavMarketIcon,
  as as NavOrdersIcon,
  ts as NavTodayIcon,
  Cs as NoteIcon,
  ud as NotificationsButton,
  hd as NotificationsButtonStates,
  vn as NotificationsIcon,
  rd as ObjectCard,
  sd as ObjectCardStates,
  Dt as ObjectRow,
  fo as ObjectRowStates,
  Yo as ObjectSheet,
  qo as ObjectSheetStates,
  Mt as OfflineIcon,
  fs as OrderIcon,
  yd as PageHeader,
  Nd as PageHeaderStates,
  go as PartyPicker,
  ko as PartyPickerStates,
  Zs as PauseIcon,
  xi as PeriodSwitcher,
  ao as PeriodSwitcherStates,
  $r as PermissionNotice,
  Go as PermissionNoticeStates,
  Ns as PhoneIcon,
  wo as PhotoUploader,
  Ao as PhotoUploaderStates,
  Me as PlusIcon,
  Co as PriceTierBuilder,
  jo as PriceTierBuilderStates,
  gs as PriceTierIcon,
  pd as ProjectSwitcher,
  fd as ProjectSwitcherStates,
  ri as QuantityStepper,
  Ks as QuantityStepperStates,
  hs as QuoteIcon,
  $s as RTL_FLIP_ICONS,
  Ds as Radio,
  Es as RadioStates,
  xs as ReportIcon,
  Ht as RetryIcon,
  ks as ReviewIcon,
  wd as SaveState,
  Ad as SaveStateStates,
  Ct as SearchField,
  zs as SearchFieldStates,
  Zn as SearchIcon,
  Sr as Section,
  Eo as SectionStates,
  nt as SegmentedControl,
  to as SegmentedControlStates,
  fe as SelectedIcon,
  Ss as SendIcon,
  K as Sheet,
  no as SheetStates,
  z as Skeleton,
  bo as SkeletonStates,
  Bo as SlideToConfirm,
  Ho as SlideToConfirmStates,
  js as SlidersIcon,
  nr as StatusBadge,
  No as StatusBadgeStates,
  Ta as StopIcon,
  pe as Surface,
  Mo as SurfaceStates,
  xd as TabBar,
  vd as TabBarStates,
  kd as TabBarTab,
  Ps as TableIcon,
  Qa as TextArea,
  _s as TextAreaStates,
  bt as TextField,
  To as TextFieldStates,
  td as Tile,
  nd as TileStates,
  lo as TimePicker,
  co as TimePickerStates,
  Sd as Toast,
  Pd as ToastStates,
  Rs as Toggle,
  Os as ToggleStates,
  Bt as ToneDoneIcon,
  zn as ToneInfoIcon,
  et as ToneProblemIcon,
  En as ToneWaitingIcon,
  ms as TransferIcon,
  ja as TrashIcon,
  So as VoiceInput,
  Po as VoiceInputStates,
  Jo as Well,
  ed as WellStates,
  ws as WhatsappIcon,
  Hs as ZoomInIcon,
  Ms as ZoomOutIcon,
  Ut as ar,
  li as currentPeriod,
  ee as dateKey,
  tt as daysInMonth,
  Y as epochDays,
  _ as formatDateParts,
  We as formatDuration,
  xe as formatMoney,
  $t as formatPeriod,
  Kr as formatTime12,
  Lt as formatTimeValue,
  me as fromEpochDays,
  U as getMoneyTexts,
  ye as getToken,
  ci as isSamePeriod,
  di as monthEndOf,
  Zt as monthStartOf,
  ei as normalizeAmount,
  Ie as normalizePeriod,
  Wr as overriddenText,
  qr as overrideTexts,
  ie as parseDateParts,
  Te as periodEnd,
  wt as pluralAr,
  Nt as pluralNouns,
  Ur as resetTextOverrides,
  Ae as startOfToday,
  ot as stepPeriod,
  m as t,
  de as tokens,
  le as useAmountVisibility,
  Qr as useCountUp,
  es as useOpenSheetCount,
  Pt as usePendingDelay,
  M as usePress,
  Jr as useSheetLayer,
  dn as useVisualViewport,
  jt as weekStartOf
};
