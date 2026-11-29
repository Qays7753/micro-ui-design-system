import { jsx as n, jsxs as b, Fragment as ee } from "react/jsx-runtime";
import { useMemo as fe, useContext as Ge, createContext as ut, useState as N, useRef as F, useCallback as U, useEffect as Y, useReducer as Vt, useId as Ce, useLayoutEffect as ze, isValidElement as It, Children as Ft } from "react";
const oe = {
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
function xe(e) {
  let t = oe;
  for (const r of e.split("."))
    t = t[r];
  return t;
}
const Dt = {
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
let Ze = {};
function Mi(e) {
  Ze = { ...e };
}
function Ti() {
  Ze = {};
}
function Ci(e) {
  return Ze[e];
}
function m(e, t) {
  let r = Ze[e] ?? Dt[e].text;
  if (t)
    for (const [a, i] of Object.entries(t))
      r = r.replaceAll(`{${a}}`, String(i));
  return r;
}
const ht = {
  movements: { zero: "لا حركات", one: "حركة واحدة", two: "حركتين", few: "حركات", many: "حركة" },
  orders: { zero: "لا طلبات", one: "طلب واحد", two: "طلتان", few: "طلبات", many: "طلب" },
  quotes: { zero: "لا عروض", one: "عرض واحد", two: "عرضان", few: "عروض", many: "عرض" },
  results: { zero: "لا نتائج", one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" },
  unread: { zero: "لا شيء غير مقروء", one: "غير مقروء واحد", two: "غير مقروءان", few: "غير مقروءة", many: "غير مقروءة" },
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: "لا عناصر", one: "عنصر واحد", two: "عنصران", few: "عناصر", many: "عنصر" }
};
function G() {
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
const Lt = new Intl.PluralRules("ar");
function pt(e, t) {
  switch (Lt.select(e)) {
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
const Et = "ص", Rt = "م";
function Je(e) {
  return `${e < 10 ? "0" : ""}${e}`;
}
function Ot(e) {
  return e instanceof Date ? { h: e.getHours(), m: e.getMinutes() } : e;
}
function Zi(e) {
  const { h: t, m: r } = Ot(e), a = t < 12 ? Et : Rt, i = t % 12 === 0 ? 12 : t % 12;
  return `${Je(i)}:${Je(r)} ${a}`;
}
const Ie = "−", zt = "+", be = 3;
function _t(e) {
  const t = String(e).trim(), r = t.startsWith("-"), a = r ? t.slice(1) : t, [i = "0", s = ""] = a.split("."), o = i.replace(/[^0-9]/g, "") || "0", d = (s + "000").slice(0, be), l = BigInt(o) * 10n ** BigInt(be) + BigInt(d || "0");
  return { negative: r, fils: l };
}
function Yt(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function Gt(e) {
  const t = 10n ** BigInt(be), r = e / t, a = e % t;
  return {
    int: Yt(r.toString()),
    frac: a === 0n ? "" : `.${a.toString().padStart(be, "0")}`
  };
}
function Fe(e, t) {
  const r = 10n ** BigInt(be), a = e / r, i = e % r;
  let s = `${a.toString()} ${t.dinar}`;
  return i !== 0n && (s += ` ${t.and}${i.toString()} ${t.fils}`), s;
}
function ge(e, t) {
  const r = t.texts;
  if (e == null)
    return {
      missing: !0,
      hidden: !1,
      debt: t.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: "",
      debtWord: t.debt === "forYou" ? r.forYou : t.debt === "againstYou" ? r.againstYou : "",
      display: r.missingGlyph,
      aria: r.missing
    };
  if (t.hidden) {
    const h = t.debt === "forYou" ? r.forYou : t.debt === "againstYou" ? r.againstYou : "", f = h ? `${h} ${r.hiddenGlyph} ${r.unit}` : `${r.hiddenGlyph} ${r.unit}`;
    return {
      missing: !1,
      hidden: !0,
      debt: t.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: r.unit,
      debtWord: h,
      display: f,
      aria: r.hidden
    };
  }
  const { negative: i, fils: s } = _t(e), o = Gt(s), d = t.debt === "forYou" ? r.forYou : t.debt === "againstYou" ? r.againstYou : "", l = d ? "" : t.flow === "in" ? zt : t.flow === "out" ? Ie : t.flow === "transfer" ? "" : i ? Ie : "", c = `${l}${o.int}${o.frac}`, p = d ? `${d} ${c} ${r.unit}` : `${c} ${r.unit}`;
  let u;
  return d ? u = `${d} ${Fe(s, r)}` : l === Ie ? u = `${r.minus} ${Fe(s, r)}` : u = Fe(s, r), {
    missing: !1,
    hidden: !1,
    debt: t.debt ?? null,
    sign: l,
    int: o.int,
    frac: o.frac,
    unit: r.unit,
    debtWord: d,
    display: p,
    aria: u
  };
}
const ft = ut({ hidden: !1 });
function qt({ children: e, hidden: t = !1 }) {
  const r = fe(() => ({ hidden: t }), [t]);
  return /* @__PURE__ */ n(ft.Provider, { value: r, children: e });
}
function de() {
  const { hidden: e } = Ge(ft);
  return { hidden: e, visible: !e };
}
const Ut = 500, Wt = xe("motion.press-cancel-px");
function C(e = {}) {
  const { onPress: t, onLongPress: r, disabled: a } = e, [i, s] = N(!1), o = F(null), d = F(null), l = F(!1), c = U(() => {
    d.current !== null && (clearTimeout(d.current), d.current = null);
  }, []), p = U(() => {
    c(), o.current = null, l.current = !1, s(!1);
  }, [c]), u = U(
    (g) => {
      if (!a && !(g.pointerType === "mouse" && g.button !== 0)) {
        if (typeof g.currentTarget.setPointerCapture == "function")
          try {
            g.currentTarget.setPointerCapture(g.pointerId);
          } catch {
          }
        o.current = { x: g.clientX, y: g.clientY }, l.current = !1, s(!0), r && (d.current = setTimeout(() => {
          l.current = !0, r();
        }, Ut));
      }
    },
    [a, r]
  ), h = U(
    (g) => {
      if (!i || o.current === null) return;
      const k = g.clientX - o.current.x, x = g.clientY - o.current.y;
      Math.hypot(k, x) > Wt && p();
    },
    [i, p]
  ), f = U(
    (g) => {
      if (!i) return;
      const k = l.current;
      p(), !k && !a && t?.();
    },
    [i, a, t, p]
  );
  return {
    isPressed: i,
    pressProps: {
      onPointerDown: u,
      onPointerMove: h,
      onPointerUp: f,
      onPointerCancel: p
    }
  };
}
const Kt = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : bt(window.visualViewport);
function bt(e) {
  const t = e.height, r = e.offsetTop, a = Math.max(0, window.innerHeight - t - r);
  return { height: t, offsetTop: r, scale: e.scale, keyboardHeight: a };
}
function Qt() {
  const [e, t] = N(Kt);
  return Y(() => {
    const r = window.visualViewport;
    if (!r) return;
    const a = () => t(bt(r));
    return a(), r.addEventListener("resize", a), r.addEventListener("scroll", a), window.addEventListener("resize", a), window.addEventListener("orientationchange", a), () => {
      r.removeEventListener("resize", a), r.removeEventListener("scroll", a), window.removeEventListener("resize", a), window.removeEventListener("orientationchange", a);
    };
  }, []), e;
}
function gt(e) {
  const [t, r] = N(!1);
  return Y(() => {
    if (!e) return;
    const a = window.setTimeout(() => r(!0), oe.motion["pending-delay"]);
    return () => {
      window.clearTimeout(a), r(!1);
    };
  }, [e]), e && t;
}
function Xt(e) {
  return 1 - Math.pow(1 - e, 3);
}
function Jt() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ji(e, t, r) {
  const [a, i] = N(() => r ? e : t), s = F(0), o = Jt();
  return Y(() => {
    if (o || !r || e === t) {
      const u = requestAnimationFrame(() => i(t));
      return () => cancelAnimationFrame(u);
    }
    const l = performance.now(), c = oe.motion.count.ms, p = (u) => {
      const h = Math.min(1, (u - l) / c);
      i(e + (t - e) * Xt(h)), h < 1 && (s.current = requestAnimationFrame(p));
    };
    return s.current = requestAnimationFrame(p), () => cancelAnimationFrame(s.current);
  }, [r, e, t, o]), Y(() => () => cancelAnimationFrame(s.current), []), r && !o && e !== t && a !== t ? a : t;
}
const qe = ut({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function en(e, t) {
  switch (t.type) {
    case "register":
      return e.includes(t.id) ? e : [...e, t.id];
    case "unregister":
      return e.includes(t.id) ? e.filter((r) => r !== t.id) : e;
    default:
      return e;
  }
}
function $i({ children: e }) {
  const [t, r] = Vt(en, []), a = U((o) => r({ type: "register", id: o }), []), i = U((o) => r({ type: "unregister", id: o }), []), s = fe(
    () => ({ sheetIds: t, registerSheet: a, unregisterSheet: i }),
    [t, a, i]
  );
  return /* @__PURE__ */ n(qe.Provider, { value: s, children: e });
}
function Vi() {
  const { sheetIds: e, registerSheet: t, unregisterSheet: r } = Ge(qe), a = Ce();
  ze(() => (t(a), () => r(a)), [a, t, r]);
  const i = e.indexOf(a) + 1 || e.length + 1, s = Math.min(i, 2), o = i === e.length;
  return {
    level: s,
    overLimit: i > 2,
    sheetZ: s === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: s === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: o
  };
}
function Ii() {
  const { sheetIds: e } = Ge(qe);
  return e.length;
}
const tn = /* @__PURE__ */ b("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ n("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ n("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ n("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ n("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ n("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ n("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ n("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ n("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function nn({ size: e = 28, className: t, ...r }) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", t].filter(Boolean).join(" "),
      ...r,
      children: tn
    }
  );
}
const rn = {
  regular: /* @__PURE__ */ n("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ n("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
};
function Fi({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: rn[t]
    }
  );
}
const an = {
  regular: /* @__PURE__ */ n("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ n("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
};
function Di({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: an[t]
    }
  );
}
const sn = {
  regular: /* @__PURE__ */ n("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ n("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function Li({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: sn[t]
    }
  );
}
const on = {
  regular: /* @__PURE__ */ n("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ n("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function Ei({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", r].filter(Boolean).join(" "),
      ...a,
      children: on[t]
    }
  );
}
const dn = {
  regular: /* @__PURE__ */ n("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ n("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
};
function Ri({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: dn[t]
    }
  );
}
const ln = {
  regular: /* @__PURE__ */ n("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function cn({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: ln[t]
    }
  );
}
const mn = {
  regular: /* @__PURE__ */ n("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function un({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: mn[t]
    }
  );
}
const hn = {
  regular: /* @__PURE__ */ n("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function pn({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: hn[t]
    }
  );
}
const fn = {
  regular: /* @__PURE__ */ n("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function bn({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", r].filter(Boolean).join(" "),
      ...a,
      children: fn[t]
    }
  );
}
const gn = {
  bold: /* @__PURE__ */ n("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function Ue({
  size: e = 16,
  weight: t = "bold",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", r].filter(Boolean).join(" "),
      ...a,
      children: gn[t]
    }
  );
}
const kn = {
  bold: /* @__PURE__ */ n("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" })
};
function We({
  size: e = 16,
  weight: t = "bold",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: kn[t]
    }
  );
}
const xn = {
  regular: /* @__PURE__ */ n("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function vn({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: xn[t]
    }
  );
}
const yn = {
  bold: /* @__PURE__ */ n("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function he({
  size: e = 16,
  weight: t = "bold",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: yn[t]
    }
  );
}
const wn = {
  regular: /* @__PURE__ */ n("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function Nn({
  size: e = 20,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: wn[t]
    }
  );
}
const An = {
  fill: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function ve({
  size: e = 20,
  weight: t = "fill",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: An[t]
    }
  );
}
const Pn = {
  bold: /* @__PURE__ */ n("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Sn({
  size: e = 16,
  weight: t = "bold",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Pn[t]
    }
  );
}
const Bn = {
  bold: /* @__PURE__ */ n("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function Oi({
  size: e = 14,
  weight: t = "bold",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Bn[t]
    }
  );
}
const Hn = {
  bold: /* @__PURE__ */ n("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function zi({
  size: e = 14,
  weight: t = "bold",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Hn[t]
    }
  );
}
const Mn = {
  bold: /* @__PURE__ */ n("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function kt({
  size: e = 14,
  weight: t = "bold",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Mn[t]
    }
  );
}
const Tn = {
  bold: /* @__PURE__ */ n("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function Cn({
  size: e = 14,
  weight: t = "bold",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Tn[t]
    }
  );
}
const Zn = {
  bold: /* @__PURE__ */ n("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Ke({
  size: e = 14,
  weight: t = "bold",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Zn[t]
    }
  );
}
const jn = {
  bold: /* @__PURE__ */ n("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function $n({
  size: e = 14,
  weight: t = "bold",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: jn[t]
    }
  );
}
const Vn = {
  bold: /* @__PURE__ */ n("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function In({
  size: e = 14,
  weight: t = "bold",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Vn[t]
    }
  );
}
const Fn = {
  regular: /* @__PURE__ */ n("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function Dn({
  size: e = 20,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Fn[t]
    }
  );
}
const Ln = {
  regular: /* @__PURE__ */ n("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function En({
  size: e = 20,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Ln[t]
    }
  );
}
const Rn = {
  regular: /* @__PURE__ */ n("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function On({
  size: e = 20,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Rn[t]
    }
  );
}
const zn = {
  regular: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function _n({
  size: e = 20,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: zn[t]
    }
  );
}
const Yn = {
  regular: /* @__PURE__ */ n("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function Gn({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Yn[t]
    }
  );
}
const qn = {
  fill: /* @__PURE__ */ n("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function Un({
  size: e = 14,
  weight: t = "fill",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: qn[t]
    }
  );
}
const Wn = {
  fill: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function Kn({
  size: e = 14,
  weight: t = "fill",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Wn[t]
    }
  );
}
const Qn = {
  regular: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function Xn({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Qn[t]
    }
  );
}
const Jn = {
  regular: /* @__PURE__ */ n("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function _i({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Jn[t]
    }
  );
}
const er = {
  regular: /* @__PURE__ */ n("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function Yi({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: er[t]
    }
  );
}
const tr = {
  regular: /* @__PURE__ */ n("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function Gi({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: tr[t]
    }
  );
}
const nr = {
  regular: /* @__PURE__ */ n("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function qi({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", r].filter(Boolean).join(" "),
      ...a,
      children: nr[t]
    }
  );
}
const rr = {
  regular: /* @__PURE__ */ n("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function Ui({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: rr[t]
    }
  );
}
const ar = {
  regular: /* @__PURE__ */ n("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function Wi({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: ar[t]
    }
  );
}
const ir = {
  regular: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function Ki({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: ir[t]
    }
  );
}
const sr = {
  regular: /* @__PURE__ */ n("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function Qi({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: sr[t]
    }
  );
}
const or = {
  regular: /* @__PURE__ */ n("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Xi({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: or[t]
    }
  );
}
const dr = {
  regular: /* @__PURE__ */ n("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function Ji({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: dr[t]
    }
  );
}
const lr = {
  regular: /* @__PURE__ */ n("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function es({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: lr[t]
    }
  );
}
const cr = {
  regular: /* @__PURE__ */ n("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" })
};
function ts({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: cr[t]
    }
  );
}
const mr = {
  regular: /* @__PURE__ */ n("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
};
function ur({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: mr[t]
    }
  );
}
const hr = {
  regular: /* @__PURE__ */ n("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" })
};
function Se({
  size: e = 20,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: hr[t]
    }
  );
}
const pr = {
  regular: /* @__PURE__ */ n("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function fr({
  size: e = 20,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: pr[t]
    }
  );
}
const br = {
  regular: /* @__PURE__ */ n("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function xt({
  size: e = 20,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: br[t]
    }
  );
}
const gr = {
  regular: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function kr({
  size: e = 20,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: gr[t]
    }
  );
}
const xr = {
  regular: /* @__PURE__ */ n("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function vr({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: xr[t]
    }
  );
}
const yr = {
  regular: /* @__PURE__ */ n("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function wr({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: yr[t]
    }
  );
}
const Nr = {
  regular: /* @__PURE__ */ n("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function Ar({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Nr[t]
    }
  );
}
const Pr = {
  regular: /* @__PURE__ */ n("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function Sr({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Pr[t]
    }
  );
}
const Br = {
  regular: /* @__PURE__ */ n("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function ns({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", r].filter(Boolean).join(" "),
      ...a,
      children: Br[t]
    }
  );
}
const Hr = {
  regular: /* @__PURE__ */ n("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function rs({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", r].filter(Boolean).join(" "),
      ...a,
      children: Hr[t]
    }
  );
}
const Mr = {
  regular: /* @__PURE__ */ n("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function as({
  size: e = 20,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Mr[t]
    }
  );
}
const Tr = {
  regular: /* @__PURE__ */ n("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function is({
  size: e = 20,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Tr[t]
    }
  );
}
const Cr = {
  regular: /* @__PURE__ */ n("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function ss({
  size: e = 20,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Cr[t]
    }
  );
}
const Zr = {
  regular: /* @__PURE__ */ n("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
};
function os({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", r].filter(Boolean).join(" "),
      ...a,
      children: Zr[t]
    }
  );
}
const jr = {
  regular: /* @__PURE__ */ n("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function ds({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: jr[t]
    }
  );
}
const $r = {
  regular: /* @__PURE__ */ n("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
};
function ls({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: $r[t]
    }
  );
}
const Vr = {
  regular: /* @__PURE__ */ n("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function cs({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Vr[t]
    }
  );
}
const Ir = {
  regular: /* @__PURE__ */ n("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function ms({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Ir[t]
    }
  );
}
const Fr = {
  regular: /* @__PURE__ */ n("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function us({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Fr[t]
    }
  );
}
const Dr = {
  regular: /* @__PURE__ */ n("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function hs({
  size: e = 20,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Dr[t]
    }
  );
}
const Lr = {
  regular: /* @__PURE__ */ n("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function ps({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Lr[t]
    }
  );
}
const Er = {
  regular: /* @__PURE__ */ n("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function fs({
  size: e = 24,
  weight: t = "regular",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Er[t]
    }
  );
}
const Rr = {
  bold: /* @__PURE__ */ n("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function bs({
  size: e = 14,
  weight: t = "bold",
  className: r,
  ...a
}) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", r].filter(Boolean).join(" "),
      ...a,
      children: Rr[t]
    }
  );
}
const gs = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send"];
function ye({
  value: e,
  flow: t,
  debt: r,
  size: a = "md",
  state: i = "idle",
  disabled: s = !1,
  className: o,
  id: d,
  style: l,
  ref: c,
  ...p
}) {
  const { hidden: u } = de(), h = u && e !== null && e !== void 0, f = ge(e, { flow: t, debt: r, hidden: h, texts: G() }), g = ["mds-money", `mds-money--${a}`, a === "lg" ? "mds-number-lg" : "", s ? "mds-money--disabled" : "", o].filter(Boolean).join(" ");
  return i === "loading" ? /* @__PURE__ */ n("span", { ref: c, id: d, style: l, className: g, "aria-busy": "true", ...p, children: /* @__PURE__ */ n("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) }) : /* @__PURE__ */ b("span", { ref: c, id: d, style: l, className: g, ...p, children: [
    /* @__PURE__ */ b("span", { className: "mds-money-visual", "aria-hidden": "true", children: [
      f.debtWord ? /* @__PURE__ */ n("span", { className: "mds-money-debt", children: f.debtWord }) : null,
      f.missing ? /* @__PURE__ */ n("span", { className: "mds-money-missing", children: G().missingGlyph }) : /* @__PURE__ */ b(ee, { children: [
        /* @__PURE__ */ n("bdi", { className: "mds-money-value", dir: "ltr", children: f.hidden ? G().hiddenGlyph : /* @__PURE__ */ b(ee, { children: [
          /* @__PURE__ */ b("span", { className: "mds-money-integer", children: [
            f.sign,
            f.int
          ] }),
          f.frac ? /* @__PURE__ */ n("span", { className: "mds-money-fraction", children: f.frac }) : null
        ] }) }),
        /* @__PURE__ */ n("span", { className: "mds-money-unit", children: f.unit })
      ] })
    ] }, h ? "hidden" : "shown"),
    /* @__PURE__ */ n("span", { className: "mds-visually-hidden", children: f.aria })
  ] });
}
const ks = [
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
function Or({
  onChange: e,
  disabled: t = !1,
  density: r = "regular",
  className: a,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const { hidden: l, visible: c } = de(), p = l ? pn : un, u = m(l ? "button.showAmounts" : "button.hideAmounts"), h = [
    "mds-amount-visibility-toggle",
    r === "large" ? "mds-amount-visibility-toggle--large" : "",
    a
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
      children: /* @__PURE__ */ n(p, { size: 24 })
    }
  );
}
const xs = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function vs({
  label: e,
  caption: t,
  selected: r = !1,
  onChange: a,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: c,
  "aria-label": p,
  ...u
}) {
  const h = [
    // .mds-control-row (base.css): the shared row-plain anatomy; the box
    // aligns to the FIRST text line, so the alignment overrides to start.
    "mds-control-row",
    "mds-checkbox",
    r ? "mds-checkbox--selected" : "",
    i ? "mds-checkbox--disabled" : "",
    s === "error" ? "mds-checkbox--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("label", { ref: c, id: d, style: l, className: h, ...u, children: [
    /* @__PURE__ */ n(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: r,
        disabled: i,
        onChange: (f) => a?.(f.target.checked),
        "aria-label": p,
        "aria-invalid": s === "error" || void 0
      }
    ),
    /* @__PURE__ */ n("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ n(he, { size: 14 }) }),
    /* @__PURE__ */ b("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ n("span", { className: "mds-checkbox-label mds-type-body", children: e }),
      t ? /* @__PURE__ */ n("span", { className: "mds-checkbox-caption mds-type-caption", children: t }) : null
    ] }),
    s === "error" ? /* @__PURE__ */ n("span", { className: "mds-checkbox-error mds-type-caption", children: m("checkbox.tickThis") }) : null
  ] });
}
const ys = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function ws({
  label: e,
  items: t,
  value: r,
  onChange: a,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: c,
  ...p
}) {
  const u = Ce(), h = [
    "mds-radio",
    i ? "mds-radio--disabled" : "",
    s === "error" ? "mds-radio--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("div", { ref: c, id: d, style: l, className: h, ...p, children: [
    /* @__PURE__ */ n("span", { className: "mds-radio-label mds-type-label", children: e }),
    /* @__PURE__ */ n("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": e, children: t.map((f) => {
      const g = f.value === r;
      return /* @__PURE__ */ b("label", { className: "mds-control-row mds-radio-row", children: [
        /* @__PURE__ */ n(
          "input",
          {
            type: "radio",
            className: "mds-radio-input mds-sr-input",
            name: u,
            checked: g,
            disabled: i || f.disabled,
            onChange: () => a?.(f.value)
          }
        ),
        /* @__PURE__ */ n("span", { className: "mds-radio-circle", "aria-hidden": "true", children: /* @__PURE__ */ n("span", { className: "mds-radio-dot" }) }),
        /* @__PURE__ */ b("span", { className: "mds-radio-text mds-control-text", children: [
          /* @__PURE__ */ n("span", { className: "mds-radio-row-label mds-type-body", children: f.label }),
          f.caption ? /* @__PURE__ */ n("span", { className: "mds-radio-caption mds-type-caption", children: f.caption }) : null
        ] })
      ] }, f.value);
    }) }),
    s === "error" ? /* @__PURE__ */ n("span", { className: "mds-radio-error mds-type-caption", children: m("radio.choose").replace("{label}", e) }) : null
  ] });
}
const Ns = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function As({
  label: e,
  caption: t,
  selected: r = !1,
  onChange: a,
  disabled: i = !1,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const p = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    r ? "mds-toggle--selected" : "",
    i ? "mds-toggle--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("label", { ref: l, id: o, style: d, className: p, ...c, children: [
    /* @__PURE__ */ n(
      "input",
      {
        type: "checkbox",
        className: "mds-toggle-input mds-sr-input",
        role: "switch",
        checked: r,
        disabled: i,
        onChange: (u) => a?.(u.target.checked),
        "aria-checked": r
      }
    ),
    /* @__PURE__ */ b("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ n("span", { className: "mds-toggle-label mds-type-body", children: e }),
      t ? /* @__PURE__ */ n("span", { className: "mds-toggle-caption mds-type-caption", children: t }) : null
    ] }),
    /* @__PURE__ */ n("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ n("span", { className: "mds-toggle-track", children: /* @__PURE__ */ n("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ n(he, { size: 14 }) }) }) })
  ] });
}
const Ps = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function zr({
  label: e,
  placeholder: t,
  value: r = "",
  onChange: a,
  disabled: i = !1,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const p = r.length > 0, u = [
    "mds-search-field",
    i ? "mds-search-field--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("div", { ref: l, id: o, style: d, className: u, ...c, children: [
    /* @__PURE__ */ n(Nn, { size: 20 }),
    /* @__PURE__ */ n(
      "input",
      {
        type: "search",
        className: "mds-search-field-input",
        role: "searchbox",
        "aria-label": e,
        placeholder: t,
        value: r,
        disabled: i,
        enterKeyHint: "search",
        onChange: (h) => a?.(h.target.value)
      }
    ),
    p ? /* @__PURE__ */ n(
      _r,
      {
        onClear: () => {
          a?.("");
        }
      }
    ) : null
  ] });
}
function _r({ onClear: e }) {
  const { isPressed: t, pressProps: r } = C({ onPress: e });
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      className: ["mds-search-field-clear", t ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": m("sr.clearSearch"),
      ...r,
      children: /* @__PURE__ */ n(ve, { size: 20 })
    }
  );
}
const Ss = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function Yr({
  label: e,
  caption: t,
  value: r = "",
  onChange: a,
  placeholder: i,
  state: s = "idle",
  disabled: o = !1,
  optional: d = !1,
  className: l,
  id: c,
  style: p,
  ref: u,
  ...h
}) {
  const f = Ce(), g = fe(() => `${f}-error`, [f]), k = [
    "mds-field",
    "mds-text-area",
    s === "error" ? "mds-text-area--error" : "",
    o ? "mds-text-area--disabled mds-field--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("div", { id: c, style: p, className: k, ...h, children: [
    /* @__PURE__ */ b("label", { className: "mds-text-area-label mds-type-label", htmlFor: c ?? f, children: [
      e,
      d ? /* @__PURE__ */ n("span", { className: "mds-text-area-optional mds-type-caption", children: m("field.optional") }) : null
    ] }),
    /* @__PURE__ */ n(
      "textarea",
      {
        ref: u,
        id: c ?? f,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: r,
        disabled: o,
        placeholder: i,
        "aria-multiline": "true",
        "aria-invalid": s === "error" || void 0,
        "aria-describedby": s === "error" ? g : void 0,
        enterKeyHint: "enter",
        onChange: (x) => a?.(x.target.value),
        onInput: (x) => {
          const w = x.currentTarget;
          w.style.height = "auto", w.style.height = `${w.scrollHeight}px`;
        }
      }
    ),
    s === "error" ? /* @__PURE__ */ b("span", { id: g, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ n(Sn, { size: 16 }),
      /* @__PURE__ */ n("span", { children: t })
    ] }) : t ? /* @__PURE__ */ n("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ n("span", { children: t }) }) : null
  ] });
}
const Bs = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
], et = 1632, Gr = 1641, qr = 1643;
function Ur(e) {
  let t = "", r = !1;
  for (const i of e) {
    const s = i.codePointAt(0);
    if (s >= et && s <= Gr) {
      const o = String(s - et);
      t = a(t, o);
      continue;
    }
    if (i >= "0" && i <= "9") {
      t = a(t, i);
      continue;
    }
    if ((s === qr || i === "." || i === ",") && !r) {
      t === "" && (t = "0"), t += ".", r = !0;
      continue;
    }
  }
  return t;
  function a(i, s) {
    return i.includes(".") && i.length - i.indexOf(".") - 1 >= 3 || i === "0" && s === "0" ? i : i === "0" ? s : i + s;
  }
}
function Wr({
  label: e,
  caption: t,
  value: r = "",
  onChange: a,
  disabled: i = !1,
  state: s = "idle",
  draft: o = !1,
  className: d,
  id: l,
  style: c,
  ref: p,
  useSystemKeyboard: u = !0,
  ...h
}) {
  const [f, g] = N(!1), k = [
    "mds-amount-field",
    i ? "mds-amount-field--disabled" : "",
    s === "error" ? "mds-amount-field--error" : "",
    o ? "mds-amount-field--draft" : "",
    d
  ].filter(Boolean).join(" "), x = f || r === "" ? r : ge(r, { texts: G() }).int + (r.includes(".") ? ge(r, { texts: G() }).frac : "");
  return /* @__PURE__ */ b("div", { id: l, style: c, className: k, ...h, children: [
    /* @__PURE__ */ n("span", { className: "mds-amount-field-label mds-type-label", children: e }),
    /* @__PURE__ */ b("div", { className: "mds-amount-field-box", children: [
      /* @__PURE__ */ n(
        "input",
        {
          ref: p,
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
          onChange: (w) => a?.(Ur(w.target.value))
        }
      ),
      /* @__PURE__ */ n("span", { className: "mds-amount-field-unit", children: G().unit })
    ] }),
    s === "error" && t ? /* @__PURE__ */ n("span", { className: "mds-amount-field-help", children: t }) : t ? /* @__PURE__ */ n("span", { className: "mds-amount-field-help", children: t }) : null
  ] });
}
const Hs = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], W = {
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
function K({ value: e, label: t, style: r, disabled: a, onPress: i }) {
  const { isPressed: s, pressProps: o } = C({ onPress: i, disabled: a }), d = [
    "mds-keypad-key",
    "mds-keypad-key--glyph",
    s ? "mds-keypad-key--pressed" : "",
    a ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      className: d,
      style: r,
      "aria-label": m(t),
      "aria-disabled": a || void 0,
      disabled: a,
      ...o,
      children: /* @__PURE__ */ n("span", { className: "mds-keypad-key-label mds-number-lg", children: e })
    }
  );
}
function Kr({ style: e, disabled: t, onPress: r, onLongPress: a }) {
  const { isPressed: i, pressProps: s } = C({ onPress: r, onLongPress: a, disabled: t }), o = [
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
      children: /* @__PURE__ */ n(ur, { size: 24 })
    }
  );
}
function Ms({
  value: e = "",
  onChange: t,
  onLongPress: r,
  disabled: a = !1,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = e.includes("."), p = c ? (e.split(".")[1] ?? "").length : 0, u = c && p >= 3, h = ["mds-keypad", a ? "mds-keypad--disabled" : "", i].filter(Boolean).join(" "), f = (g) => a || g === "." && c || g !== "." && u;
  return /* @__PURE__ */ b(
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
        /* @__PURE__ */ n(K, { value: "1", label: W[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: f("1"), onPress: () => t?.("1") }),
        /* @__PURE__ */ n(K, { value: "2", label: W[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: f("2"), onPress: () => t?.("2") }),
        /* @__PURE__ */ n(K, { value: "3", label: W[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: f("3"), onPress: () => t?.("3") }),
        /* @__PURE__ */ n(
          Kr,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: a,
            onPress: () => t?.("backspace"),
            onLongPress: () => r?.()
          }
        ),
        /* @__PURE__ */ n(K, { value: "4", label: W[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: f("4"), onPress: () => t?.("4") }),
        /* @__PURE__ */ n(K, { value: "5", label: W[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: f("5"), onPress: () => t?.("5") }),
        /* @__PURE__ */ n(K, { value: "6", label: W[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: f("6"), onPress: () => t?.("6") }),
        /* @__PURE__ */ n(K, { value: "7", label: W[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: f("7"), onPress: () => t?.("7") }),
        /* @__PURE__ */ n(K, { value: "8", label: W[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: f("8"), onPress: () => t?.("8") }),
        /* @__PURE__ */ n(K, { value: "9", label: W[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: f("9"), onPress: () => t?.("9") }),
        /* @__PURE__ */ n(K, { value: ".", label: W["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: f("."), onPress: () => t?.(".") }),
        /* @__PURE__ */ n(K, { value: "0", label: W[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: f("0"), onPress: () => t?.("0") }),
        /* @__PURE__ */ n(K, { value: "000", label: W["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: f("000"), onPress: () => t?.("000") })
      ]
    }
  );
}
const Ts = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], le = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function Cs({
  value: e,
  onChange: t,
  disabled: r = !1,
  state: a = "idle",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = [
    "mds-movement-type",
    a === "error" ? "mds-movement-type--error" : "",
    i
  ].filter(Boolean).join(" "), p = (u, h) => {
    const f = u === void 0 ? -1 : le.findIndex((g) => g.value === u);
    return le[(f + h + le.length) % le.length] ?? le[0];
  };
  return /* @__PURE__ */ b(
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
        /* @__PURE__ */ n("div", { className: "mds-segmented", children: le.map((u) => /* @__PURE__ */ n(
          Qr,
          {
            segment: u,
            selected: u.value === e,
            disabled: r,
            onChange: t,
            walk: p
          },
          u.value
        )) }),
        a === "error" ? /* @__PURE__ */ n("span", { className: "mds-movement-type-error mds-type-caption", children: m("movementType.choose") }) : null
      ]
    }
  );
}
function Qr({
  segment: e,
  selected: t,
  disabled: r,
  onChange: a,
  walk: i
}) {
  const { isPressed: s, pressProps: o } = C({ onPress: () => a?.(e.value), disabled: r }), d = [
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
      disabled: r,
      "data-ds-exempt": r ? void 0 : "",
      onKeyDown: (l) => {
        const c = l.key === "ArrowLeft" || l.key === "ArrowDown" ? 1 : l.key === "ArrowRight" || l.key === "ArrowUp" ? -1 : 0;
        if (c === 0) return;
        l.preventDefault();
        const p = i(e.value, c);
        a?.(p.value);
        const u = l.currentTarget.parentElement;
        (u ? Array.from(u.querySelectorAll('[role="radio"]')) : [])[le.findIndex((f) => f.value === p.value)]?.focus();
      },
      ...o,
      children: /* @__PURE__ */ n("span", { className: "mds-segmented-segment-label", children: m(e.word) })
    }
  );
}
const Zs = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
], Xr = xe("motion.response-max-ms");
function Jr({
  label: e,
  value: t,
  onChange: r,
  min: a = 0,
  max: i,
  step: s = 1,
  disabled: o = !1,
  className: d,
  id: l,
  style: c,
  ref: p,
  ...u
}) {
  const h = t ?? a, f = o || h <= a, g = o || i !== void 0 && h >= i, [k, x] = N(null), w = k ?? String(h), y = F(null), v = F(() => {
  }), M = F(t), S = U(() => {
    y.current !== null && (clearInterval(y.current), y.current = null);
  }, []), A = U(
    (V) => {
      x(null);
      const B = (M.current ?? a) + V * s;
      B < a || i !== void 0 && B > i || r?.(B);
    },
    [a, i, s, r]
  );
  Y(() => {
    v.current = A, M.current = t;
  });
  const j = U((V) => {
    S(), v.current(V), y.current = setInterval(() => v.current(V), Xr);
  }, [S]);
  Y(() => S, [S]);
  const Z = ["mds-quantity-stepper", o ? "mds-quantity-stepper--disabled" : "", d].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "div",
    {
      ref: p,
      id: l,
      style: c,
      className: Z,
      dir: "ltr",
      role: "group",
      "aria-label": e,
      "data-value": h,
      ...u,
      children: [
        /* @__PURE__ */ n(
          tt,
          {
            icon: /* @__PURE__ */ n(fr, { size: 20 }),
            name: m("quantity.decrease"),
            disabled: f,
            step: () => A(-1),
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
            value: w,
            disabled: o,
            onFocus: () => x(String(h)),
            onChange: (V) => {
              const B = V.currentTarget.value;
              x(B);
              const P = Number.parseInt(B, 10);
              Number.isFinite(P) && P >= a && (i === void 0 || P <= i) && r?.(P);
            },
            onBlur: () => {
              const V = Number.parseInt(k ?? "", 10), B = Number.isFinite(V) ? Math.min(Math.max(V, a), i ?? Number.MAX_SAFE_INTEGER) : h, P = Math.round(B / s) * s, $ = Math.min(Math.max(P, a), i ?? Number.MAX_SAFE_INTEGER);
              $ !== h && r?.($), x(null);
            }
          }
        ),
        /* @__PURE__ */ n(
          tt,
          {
            icon: /* @__PURE__ */ n(Se, { size: 20 }),
            name: m("quantity.increase"),
            disabled: g,
            step: () => A(1),
            startRepeat: () => j(1),
            stopRepeat: S
          }
        )
      ]
    }
  );
}
function tt({
  icon: e,
  name: t,
  disabled: r,
  step: a,
  startRepeat: i,
  stopRepeat: s
}) {
  const { isPressed: o, pressProps: d } = C({
    onPress: a,
    onLongPress: i,
    disabled: r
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
      "aria-disabled": r || void 0,
      disabled: r,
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
const js = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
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
function te(e) {
  if (!e) return;
  const t = e.split("/");
  if (t.length !== 3) return;
  const r = Number.parseInt(t[0], 10), a = Number.parseInt(t[1], 10), i = Number.parseInt(t[2], 10);
  if (!(!Number.isFinite(r) || !Number.isFinite(a) || !Number.isFinite(i)) && !(a < 1 || a > 12 || r < 1 || r > Qe(i, a)))
    return { year: i, month: a, day: r };
}
function Qe(e, t) {
  return new Date(Date.UTC(e, t, 0)).getUTCDate();
}
function R(e) {
  return `${ke(e.day)}/${ke(e.month)}/${e.year}`;
}
function _(e) {
  return Math.floor(Date.UTC(e.year, e.month - 1, e.day) / 864e5);
}
function ce(e) {
  const t = new Date(e * 864e5);
  return { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() };
}
function Q(e) {
  const t = te(e);
  return t ? t.year * 1e4 + t.month * 100 + t.day : Number.NaN;
}
function ke(e) {
  return e < 10 ? `0${e}` : String(e);
}
function ta(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function vt(e, t) {
  const r = (ta(e) - t + 7) % 7;
  return ce(_(e) - r);
}
function yt(e) {
  return { year: e.year, month: e.month, day: 1 };
}
function na(e) {
  return { year: e.year, month: e.month, day: Qe(e.year, e.month) };
}
function je(e, t) {
  const r = te(e.start);
  if (!r) return e;
  if (e.size === "week")
    return { ...e, start: R(vt(r, t)) };
  if (e.size === "month")
    return { ...e, start: R(yt(r)) };
  if (e.size === "custom") {
    const a = te(e.end ?? e.start) ?? r, [i, s] = _(r) <= _(a) ? [r, a] : [a, r];
    return { size: "custom", start: R(i), end: R(s) };
  }
  return { ...e, start: R(r) };
}
function Be(e) {
  const t = te(e.start);
  return t ? e.size === "day" ? t : e.size === "week" ? ce(_(t) + 6) : e.size === "month" ? na(t) : te(e.end ?? e.start) ?? t : we();
}
function nt(e, t, r) {
  const a = je(e, t), i = te(a.start);
  if (!i) return a;
  if (a.size === "month") {
    const s = i.month + r, o = s < 1 ? { year: i.year - 1, month: 12, day: 1 } : s > 12 ? { year: i.year + 1, month: 1, day: 1 } : { year: i.year, month: s, day: 1 };
    return { size: "month", start: R(o) };
  }
  if (a.size === "week")
    return { size: "week", start: R(ce(_(i) + r * 7)) };
  if (a.size === "custom") {
    const s = _(Be(a)) - _(i) + 1, o = r * s;
    return {
      size: "custom",
      start: R(ce(_(i) + o)),
      end: R(ce(_(Be(a)) + o))
    };
  }
  return { size: "day", start: R(ce(_(i) + r)) };
}
function ra(e, t, r) {
  return e === "month" ? { size: "month", start: R(yt(r)) } : e === "week" ? { size: "week", start: R(vt(r, t)) } : { size: "day", start: R(r) };
}
function aa(e, t) {
  return Q(e.start) === Q(t.start) && e.size === t.size;
}
function we() {
  const e = /* @__PURE__ */ new Date();
  return { year: e.getFullYear(), month: e.getMonth() + 1, day: e.getDate() };
}
function He(e) {
  return m(ea[e]);
}
function Me(e) {
  return `${e.day} ${He(e.month)}`;
}
function wt(e, t, r = we()) {
  const a = je(e, t), i = te(a.start);
  if (!i) return { text: "", spoken: "" };
  const s = Be(a);
  return a.size === "month" ? {
    text: `${ke(i.month)}/${i.year}`,
    spoken: `${He(i.month)} ${i.year}`
  } : a.size === "week" ? {
    text: `${rt(i)} – ${rt(s)}`,
    spoken: `${Me(i)} ${m("period.spokenTo")} ${at(s, i)}`
  } : a.size === "custom" ? {
    text: `${R(i)} – ${R(s)}`,
    spoken: `${Me(i)} ${m("period.spokenTo")} ${at(s, i)}`
  } : {
    text: _(i) === _(r) ? m("dateWord.today") : R(i),
    spoken: `${i.day} ${He(i.month)} ${i.year}`
  };
}
function rt(e) {
  return `${ke(e.day)}/${ke(e.month)}`;
}
function at(e, t) {
  return e.year !== t.year ? `${Me(e)} ${e.year} ${t.year}` : e.month !== t.month ? `${Me(e)} ${e.year}` : `${e.day} ${He(e.month)} ${e.year}`;
}
function X({
  label: e,
  onPress: t,
  onLongPress: r,
  disabled: a = !1,
  density: i = "regular",
  className: s,
  id: o,
  style: d,
  ref: l,
  children: c,
  ...p
}) {
  const { isPressed: u, pressProps: h } = C({ onPress: t, onLongPress: r, disabled: a }), f = [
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
      ...p,
      ...h,
      type: "button",
      className: f,
      "aria-label": e,
      disabled: a,
      children: c
    }
  );
}
const $s = [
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
], Nt = {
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
function ia({
  month: e,
  value: t,
  items: r,
  min: a,
  max: i,
  weekStart: s = 0,
  mode: o = "single",
  onChange: d,
  className: l,
  id: c,
  style: p,
  ref: u,
  ...h
}) {
  const f = we(), g = fe(() => {
    const A = e.split("/");
    if (A.length === 2) {
      const j = Number.parseInt(A[1], 10), Z = Number.parseInt(A[0], 10);
      if (Number.isFinite(j) && Number.isFinite(Z) && Z >= 1 && Z <= 12)
        return { year: j, month: Z };
    }
    return { year: f.year, month: f.month };
  }, [e, f.year, f.month]), k = fe(
    () => oa(g.year, g.month, s),
    [g.year, g.month, s]
  ), x = o === "single" && typeof t == "string" ? t : void 0, w = o === "range" && t !== void 0 && typeof t != "string" ? t : void 0, y = k.flat().find((A) => A !== null)?.date, v = ["mds-month-grid", `mds-month-grid--${o}`, l].filter(Boolean).join(" "), M = m("month.srGrid", { month: m(Nt[g.month]), year: g.year }), S = (A) => {
    if (o === "single") {
      d?.(A.date);
      return;
    }
    if (o === "range") {
      if (w === void 0 || w.start === void 0 || w.end !== void 0) {
        d?.({ start: A.date });
        return;
      }
      if (Q(A.date) <= Q(w.start)) {
        d?.({ start: A.date });
        return;
      }
      d?.({ start: w.start, end: A.date });
    }
  };
  return /* @__PURE__ */ b(
    "div",
    {
      ref: u,
      id: c,
      style: p,
      className: v,
      role: "grid",
      "aria-label": M,
      "data-month": `${String(g.month).padStart(2, "0")}/${g.year}`,
      onKeyDown: o === "view" ? void 0 : (A) => ca(A),
      ...h,
      children: [
        /* @__PURE__ */ n("div", { className: "mds-month-days", role: "row", children: _e.map((A, j) => /* @__PURE__ */ n("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: m(_e[(j + s) % 7]) }, j)) }),
        k.map((A, j) => /* @__PURE__ */ n("div", { className: "mds-month-week", role: "row", children: A.map((Z, V) => {
          if (!Z)
            return /* @__PURE__ */ n("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, V);
          const B = Z.date === y;
          return /* @__PURE__ */ n(
            sa,
            {
              day: Z,
              selected: x === Z.date,
              rangeStart: w?.start === Z.date,
              rangeEnd: w?.end === Z.date,
              inRange: w?.start !== void 0 && w?.end !== void 0 && Q(w.start) <= Q(Z.date) && Q(Z.date) <= Q(w.end),
              count: r?.[Z.date] ?? 0,
              disabled: a !== void 0 && Q(Z.date) < Q(a) || i !== void 0 && Q(Z.date) > Q(i),
              focusable: B,
              mode: o,
              isToday: _(Z) === _(f),
              onPick: S
            },
            Z.date
          );
        }) }, j))
      ]
    }
  );
}
function sa({
  day: e,
  selected: t,
  rangeStart: r,
  rangeEnd: a,
  inRange: i,
  count: s,
  disabled: o,
  focusable: d,
  mode: l,
  isToday: c,
  onPick: p
}) {
  const u = l !== "view" && !o, { isPressed: h, pressProps: f } = C({
    onPress: () => p(e),
    disabled: !u
  }), g = da(e, c, s), k = [
    "mds-month-cell-button",
    t || r || a ? "mds-month-cell-button--selected" : "",
    i ? "mds-month-cell-button--in-range" : "",
    r ? "mds-month-cell-button--range-start" : "",
    a ? "mds-month-cell-button--range-end" : "",
    c ? "mds-month-cell-button--today" : "",
    h ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), x = /* @__PURE__ */ b("span", { className: s >= 1 ? "mds-month-dots" : "mds-month-dots mds-month-dots--empty", "aria-hidden": "true", children: [
    s >= 1 ? /* @__PURE__ */ n("span", { className: "mds-month-dot" }) : null,
    s >= 2 ? /* @__PURE__ */ n("span", { className: "mds-month-dot" }) : null,
    s >= 3 ? /* @__PURE__ */ n("span", { className: "mds-month-dot" }) : null
  ] }), w = /* @__PURE__ */ n("span", { className: "mds-month-mark", children: /* @__PURE__ */ n("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) });
  return /* @__PURE__ */ n("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": t || r || a || i ? !0 : void 0, children: l === "view" ? /* @__PURE__ */ b("span", { className: "mds-month-cell-static", "data-day": e.date, children: [
    w,
    x
  ] }) : /* @__PURE__ */ b(
    "button",
    {
      type: "button",
      className: k,
      "aria-label": g,
      disabled: o,
      tabIndex: d ? 0 : -1,
      "data-day": e.date,
      ...u ? f : {},
      children: [
        w,
        x
      ]
    }
  ) });
}
function oa(e, t, r) {
  const a = Qe(e, t), i = (new Date(Date.UTC(e, t - 1, 1)).getUTCDay() - r + 7) % 7, s = [];
  for (let d = 0; d < i; d += 1) s.push(null);
  for (let d = 1; d <= a; d += 1)
    s.push({ year: e, month: t, day: d, date: R({ year: e, month: t, day: d }) });
  for (; s.length % 7 !== 0; ) s.push(null);
  const o = [];
  for (let d = 0; d < s.length; d += 7) o.push(s.slice(d, d + 7));
  return o;
}
function da(e, t, r) {
  let a = m("month.srCell", {
    day: e.day,
    month: m(Nt[e.month]),
    weekday: m(_e[la(e)])
  });
  return t && (a = m("month.srCellToday", { name: a, today: m("dateWord.today") })), r > 0 && (a = m("month.srCellCount", { name: a, counted: pt(r, ht.dayItems) })), a;
}
function la(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function ca(e) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  const t = document.activeElement;
  if (!t || !t.dataset.day) return;
  const r = ma(t.dataset.day);
  if (!r) return;
  e.preventDefault();
  const a = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : e.key === "ArrowUp" ? -7 : 7, i = R(ce(_(r) + a)), s = e.currentTarget.querySelector(`button[data-day="${i}"]`);
  s && !s.disabled && s.focus();
}
function ma(e) {
  const t = e.split("/");
  if (t.length !== 3) return;
  const r = Number.parseInt(t[0], 10), a = Number.parseInt(t[1], 10), i = Number.parseInt(t[2], 10);
  if (!(!Number.isFinite(r) || !Number.isFinite(a) || !Number.isFinite(i)))
    return { year: i, month: a, day: r };
}
const Vs = [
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
function me({
  variant: e = "primary",
  mode: t = "surface",
  size: r = "md",
  loading: a = !1,
  leading: i,
  trailing: s,
  onPress: o,
  onLongPress: d,
  disabled: l = !1,
  className: c,
  id: p,
  style: u,
  ref: h,
  children: f,
  ...g
}) {
  const { isPressed: k, pressProps: x } = C({
    onPress: o,
    onLongPress: d,
    disabled: l || a
  }), w = gt(a), y = [
    "mds-button",
    `mds-button--${e}`,
    `mds-button--${r}`,
    t === "canvas" ? "mds-button--on-canvas" : "",
    k ? "mds-button--pressed" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "button",
    {
      ref: h,
      id: p,
      style: u,
      ...g,
      ...x,
      type: "button",
      className: y,
      disabled: l,
      "aria-busy": a || void 0,
      children: [
        w ? /* @__PURE__ */ n("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : i ? /* @__PURE__ */ n("span", { className: "mds-button-icon", children: i }) : null,
        /* @__PURE__ */ n("span", { className: "mds-button-label", children: f }),
        s ? /* @__PURE__ */ n("span", { className: "mds-button-icon", children: s }) : null
      ]
    }
  );
}
const Is = [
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
function $e({
  label: e,
  onPress: t,
  loading: r = !1,
  disabled: a = !1,
  caption: i,
  onRetry: s,
  leading: o = !0,
  trailing: d,
  className: l,
  id: c,
  style: p,
  ref: u,
  ...h
}) {
  const f = Qt(), g = f.keyboardHeight > 0 ? {
    bottom: `calc(${f.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, k = ["mds-action-bar", o ? "mds-action-bar--more" : "", l].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "div",
    {
      ref: u,
      id: c,
      style: { ...g, ...p },
      className: k,
      role: "group",
      "aria-label": e,
      ...h,
      children: [
        i ? /* @__PURE__ */ n(me, { variant: "text", onPress: s, className: "mds-action-bar-secondary", children: i }) : null,
        /* @__PURE__ */ n(
          me,
          {
            variant: "primary",
            onPress: t,
            loading: r,
            disabled: a,
            leading: d,
            className: "mds-action-bar-primary",
            children: e
          }
        )
      ]
    }
  );
}
const Fs = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function At({
  leading: e,
  value: t,
  onChange: r,
  disabled: a = !1,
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
      children: e.map((p) => /* @__PURE__ */ n(
        ua,
        {
          segment: p,
          selected: p.value === t,
          disabled: a || p.disabled === !0,
          onChange: r
        },
        p.value
      ))
    }
  );
}
function ua({
  segment: e,
  selected: t,
  disabled: r,
  onChange: a
}) {
  const { isPressed: i, pressProps: s } = C({ onPress: () => a(e.value), disabled: r }), o = [
    "mds-segmented-segment",
    t ? "mds-segmented-segment--selected" : "",
    i ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "button",
    {
      type: "button",
      className: o,
      "aria-pressed": t === !0,
      disabled: r,
      "data-ds-exempt": r ? void 0 : "",
      ...s,
      children: [
        e.leading ? /* @__PURE__ */ n("span", { className: "mds-segmented-segment-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ n("span", { className: "mds-segmented-segment-label", children: e.label })
      ]
    }
  );
}
const Ds = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], De = /* @__PURE__ */ new Set();
function re({
  label: e,
  variant: t = "detail",
  children: r,
  headerActions: a,
  onDismiss: i,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const p = F(null), [u, h] = N(0), [f, g] = N(!1), [k, x] = N(!1), w = F(0), y = F(0), v = F(0), M = F(null), S = F(i);
  Y(() => {
    S.current = i;
  }, [i]);
  const A = U(() => {
    M.current?.focus?.(), S.current();
  }, []), [j] = N(() => /* @__PURE__ */ Symbol("sheet")), [Z] = N(() => (De.add(j), De.size >= 2 ? 2 : 1));
  Y(
    () => () => {
      De.delete(j);
    },
    [j]
  );
  const V = () => {
    const H = p.current?.querySelector(".mds-sheet-panel");
    return H ? H.getBoundingClientRect().height * 0.3 : 0;
  }, B = U(() => {
    if (k) return;
    M.current = document.activeElement ?? null, x(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (E) => setTimeout(() => E(performance.now()), 0))(() => {
      const E = p.current?.querySelector(".mds-sheet-panel");
      if (!E) {
        A();
        return;
      }
      const q = getComputedStyle(E).transitionDuration, ue = q && q !== "0s" && q !== "";
      if (E.style.transform = "translateY(100%)", !ue) {
        A();
        return;
      }
      const ne = (T) => {
        T.propertyName === "transform" && (E.removeEventListener("transitionend", ne), A());
      };
      E.addEventListener("transitionend", ne);
    });
  }, [k, A]), P = (H) => {
    if (!f) return;
    const E = performance.now(), q = E - v.current;
    q > 0 && (w.current = (H.clientY - y.current) / q), y.current = H.clientY, v.current = E, h(Math.max(0, H.clientY - $.current));
  }, $ = F(0), D = (H) => {
    const E = H.target, q = p.current?.querySelector(".mds-sheet-body");
    if (!(q?.contains(E) && q && q.scrollTop > 0)) {
      if (k) {
        const ne = p.current?.querySelector(".mds-sheet-panel");
        ne && (ne.style.transform = u ? `translateY(${u}px)` : ""), x(!1);
      }
      w.current = 0, y.current = H.clientY, v.current = performance.now(), g(!0), H.currentTarget.setPointerCapture?.(H.pointerId);
    }
  }, L = () => {
    if (!f) return;
    g(!1);
    const H = u > V(), E = w.current > 0.6;
    H || E ? B() : h(0);
  };
  Y(() => {
    const H = (E) => {
      E.key === "Escape" && B();
    };
    return window.addEventListener("keydown", H), () => window.removeEventListener("keydown", H);
  }, [B]);
  const O = [
    "mds-sheet",
    t === "form" ? "mds-sheet--form" : "",
    Z === 2 ? "mds-sheet--stacked" : "",
    f ? "mds-sheet--dragging" : "",
    k ? "mds-sheet--closing" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "div",
    {
      ref: (H) => {
        p.current = H, typeof l == "function" ? l(H) : l && (l.current = H);
      },
      id: o,
      style: d,
      className: O,
      "data-ds-sheet-level": String(Z),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": e,
      ...c,
      children: [
        /* @__PURE__ */ n(
          "div",
          {
            className: "mds-sheet-scrim",
            onClick: () => B(),
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ b(
          "div",
          {
            className: "mds-sheet-panel",
            style: u ? { transform: `translateY(${u}px)` } : void 0,
            children: [
              /* @__PURE__ */ b(
                "div",
                {
                  className: "mds-sheet-grab",
                  onPointerDown: (H) => {
                    $.current = H.clientY - u, D(H);
                  },
                  onPointerMove: P,
                  onPointerUp: L,
                  onPointerCancel: L,
                  children: [
                    /* @__PURE__ */ n("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                    /* @__PURE__ */ n("header", { className: "mds-sheet-header", children: /* @__PURE__ */ n("h2", { className: "mds-sheet-title mds-type-title-section", children: e }) })
                  ]
                }
              ),
              /* @__PURE__ */ n("div", { className: "mds-sheet-close", children: /* @__PURE__ */ n(X, { label: e, onPress: B, children: /* @__PURE__ */ n(vn, {}) }) }),
              a ? /* @__PURE__ */ n("div", { className: "mds-sheet-actions", children: a }) : null,
              /* @__PURE__ */ n("div", { className: "mds-sheet-body", children: r })
            ]
          }
        )
      ]
    }
  );
}
const Ls = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked"
], Pt = ["day", "week", "month"];
function ha({
  value: e,
  items: t = Pt,
  max: r,
  weekStart: a = 0,
  onChange: i,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const [p, u] = N(!1), h = je(e, a), f = we(), g = wt(h, a, f), k = nt(h, a, 1), x = te(r), w = x !== void 0 && _(Be(k)) > _(x), y = h.size === "day" || h.size === "week" || h.size === "month" ? ra(h.size, a, f) : void 0, v = y !== void 0 && !aa(h, y), M = ["mds-period-switcher", s].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("div", { ref: l, id: o, style: d, className: M, "data-size": h.size, ...c, children: [
    /* @__PURE__ */ n(
      X,
      {
        label: m(it(h.size, -1)),
        onPress: () => i?.(nt(h, a, -1)),
        children: /* @__PURE__ */ n(bn, {})
      }
    ),
    t.length === 1 ? /* @__PURE__ */ n(fa, { text: g.text }) : /* @__PURE__ */ n(
      pa,
      {
        name: m("period.srName", { spoken: g.spoken }),
        text: g.text,
        onOpen: () => u(!0)
      }
    ),
    /* @__PURE__ */ n(
      X,
      {
        label: m(it(h.size, 1)),
        onPress: () => i?.(k),
        disabled: w,
        children: /* @__PURE__ */ n(Ue, { size: 24 })
      }
    ),
    v && y ? /* @__PURE__ */ n(
      me,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        onPress: () => i?.(y),
        children: m(xa(h.size))
      }
    ) : null,
    /* @__PURE__ */ n("span", { className: "mds-visually-hidden", "aria-live": "polite", children: g.spoken }),
    p && t.length > 1 ? /* @__PURE__ */ n(
      ba,
      {
        value: h,
        items: t,
        weekStart: a,
        onResize: (S) => {
          i?.(S), u(!1);
        },
        onDismiss: () => u(!1)
      }
    ) : null
  ] });
}
function pa({
  name: e,
  text: t,
  onOpen: r
}) {
  const { isPressed: a, pressProps: i } = C({ onPress: r }), s = [
    "mds-period-label",
    "mds-period-label--button",
    a ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("button", { type: "button", className: s, "aria-label": e, ...i, children: [
    /* @__PURE__ */ n("span", { className: "mds-period-label-text mds-type-label-strong", children: t }, t),
    /* @__PURE__ */ n(We, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function fa({ text: e }) {
  return /* @__PURE__ */ n("span", { className: "mds-period-label", children: /* @__PURE__ */ n("span", { className: "mds-period-label-text mds-type-label-strong", children: e }, e) });
}
function ba({
  value: e,
  items: t,
  weekStart: r,
  onResize: a,
  onDismiss: i
}) {
  const [s, o] = N(!1), d = Pt.filter((l) => t.includes(l)).map((l) => ({
    value: l,
    label: m(ka(l))
  }));
  return /* @__PURE__ */ b(re, { label: m("period.sheetTitle"), onDismiss: i, children: [
    d.length > 1 ? /* @__PURE__ */ n(
      At,
      {
        label: m("period.sizeGroup"),
        leading: d,
        value: e.size === "custom" ? "" : e.size,
        onChange: (l) => {
          a(je({ size: l, start: e.start }, r));
        }
      }
    ) : null,
    t.includes("custom") ? /* @__PURE__ */ n(ga, { armed: s, onArm: () => o(!0) }) : null,
    s ? /* @__PURE__ */ n($e, { label: m("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function ga({ armed: e, onArm: t }) {
  const { isPressed: r, pressProps: a } = C({ onPress: t }), i = [
    "mds-period-custom",
    e ? "mds-period-custom--armed" : "",
    r ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n("button", { type: "button", className: i, "aria-pressed": e, ...a, children: /* @__PURE__ */ n("span", { className: "mds-period-custom-text mds-type-body-strong", children: m("period.custom") }) });
}
function ka(e) {
  return e === "day" ? "period.day" : e === "week" ? "period.week" : e === "month" ? "period.month" : "period.custom";
}
function it(e, t) {
  return e === "day" ? t === -1 ? "period.srDayPrev" : "period.srDayNext" : e === "week" ? t === -1 ? "period.srWeekPrev" : "period.srWeekNext" : e === "month" ? t === -1 ? "period.srMonthPrev" : "period.srMonthNext" : t === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function xa(e) {
  return e === "week" ? "period.thisWeek" : e === "month" ? "period.thisMonth" : "period.today";
}
const Es = [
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
function St({ label: e, value: t, min: r, max: a, onChange: i, onDismiss: s }) {
  const [o, d] = N(() => {
    const c = te(t) ?? we();
    return { size: "month", start: `01/${String(c.month).padStart(2, "0")}/${c.year}` };
  }), l = o.start.slice(3);
  return /* @__PURE__ */ b(re, { label: e, onDismiss: s, children: [
    /* @__PURE__ */ n(ha, { items: ["month"], value: o, onChange: d }),
    /* @__PURE__ */ n(
      ia,
      {
        className: "mds-date-sheet-grid",
        month: l,
        mode: "single",
        weekStart: 0,
        value: va(t, l) ? t : void 0,
        min: r,
        max: a,
        onChange: (c) => typeof c == "string" && i?.(c)
      },
      l
    )
  ] });
}
function va(e, t) {
  const r = te(e);
  return r ? `${String(r.month).padStart(2, "0")}/${r.year}` === t : !1;
}
function Rs({
  label: e,
  value: t,
  min: r,
  max: a,
  onChange: i,
  optional: s = !1,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: c,
  style: p,
  ref: u,
  ...h
}) {
  const [f, g] = N(!1), k = [
    "mds-date-field",
    d === "error" ? "mds-date-field--error" : "",
    o ? "mds-date-field--disabled" : "",
    l
  ].filter(Boolean).join(" "), x = t !== void 0 ? wt({ size: "day", start: t }, 0).spoken : void 0, w = x !== void 0 ? m("datePicker.srName", { label: e, date: x }) : e;
  return /* @__PURE__ */ b("span", { ref: u, id: c, style: p, className: k, ...h, children: [
    /* @__PURE__ */ n("span", { className: "mds-date-field-label mds-type-label", children: e }),
    /* @__PURE__ */ n(
      ya,
      {
        name: w,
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
    f ? /* @__PURE__ */ n(
      St,
      {
        label: e,
        value: t,
        min: r,
        max: a,
        onChange: (y) => {
          i?.(y), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function ya({
  name: e,
  text: t,
  disabled: r,
  error: a,
  onOpen: i,
  hasValue: s,
  optional: o,
  onClearValue: d
}) {
  const { isPressed: l, pressProps: c } = C({ onPress: i, disabled: r }), p = [
    "mds-text-field-input",
    "mds-picker-field-box",
    l ? "mds-picker-field-box--pressed" : "",
    a ? "mds-date-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ b(
      "button",
      {
        type: "button",
        className: p,
        "aria-label": e,
        disabled: r,
        ...c,
        children: [
          t ? /* @__PURE__ */ n("span", { className: "mds-date-field-text", children: t }) : /* @__PURE__ */ n("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ n(xt, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    o && s ? /* @__PURE__ */ n(X, { label: m("sr.clear"), disabled: r, onPress: d, children: /* @__PURE__ */ n(ve, { size: 20 }) }) : null
  ] });
}
const Os = [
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
function Le(e) {
  if (!e) return Number.NaN;
  const t = e.split("/");
  if (t.length !== 3) return Number.NaN;
  const r = Number.parseInt(t[0], 10), a = Number.parseInt(t[1], 10), i = Number.parseInt(t[2], 10);
  return !Number.isFinite(r) || !Number.isFinite(a) || !Number.isFinite(i) ? Number.NaN : i * 1e4 + a * 100 + r;
}
function zs({
  label: e,
  value: t,
  items: r,
  min: a,
  max: i,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: c,
  style: p,
  ref: u,
  ...h
}) {
  const [f, g] = N(!1), k = r.some((v) => v.value === t), x = t !== void 0 && !k ? t : void 0, w = (v) => {
    const M = Le(v), S = Le(a), A = Le(i);
    return !!(Number.isFinite(M) && Number.isFinite(S) && M < S || Number.isFinite(M) && Number.isFinite(A) && M > A);
  }, y = [
    "mds-date-quick",
    d === "error" ? "mds-date-quick--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "div",
    {
      ref: u,
      id: c,
      style: p,
      className: y,
      role: "radiogroup",
      "aria-label": e,
      "data-value": t ?? "",
      ...h,
      children: [
        /* @__PURE__ */ b("div", { className: "mds-date-quick-row", children: [
          r.map((v) => /* @__PURE__ */ n(
            wa,
            {
              item: v,
              selected: v.value === t,
              disabled: o || w(v.value),
              onChange: s
            },
            v.value
          )),
          /* @__PURE__ */ n(
            Na,
            {
              customDate: x,
              disabled: o,
              onChange: s,
              onOpenSheet: () => g(!0)
            }
          )
        ] }),
        d === "error" ? /* @__PURE__ */ n("span", { className: "mds-date-quick-error mds-type-caption", children: m("dateQuick.choose") }) : null,
        f ? /* @__PURE__ */ n(
          St,
          {
            label: m("dateQuick.other"),
            value: x,
            min: a,
            max: i,
            onChange: (v) => {
              s?.(v), g(!1);
            },
            onDismiss: () => g(!1)
          }
        ) : null
      ]
    }
  );
}
function wa({
  item: e,
  selected: t,
  disabled: r,
  onChange: a
}) {
  const { isPressed: i, pressProps: s } = C({ onPress: () => a?.(e.value), disabled: r }), o = [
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
      disabled: r,
      "data-ds-exempt": r ? void 0 : "",
      ...s,
      children: /* @__PURE__ */ n("span", { className: "mds-filter-chip-label", children: e.label })
    }
  );
}
function Na({
  customDate: e,
  disabled: t,
  onChange: r,
  onOpenSheet: a
}) {
  const i = e !== void 0, { isPressed: s, pressProps: o } = C({
    onPress: () => i ? r?.(e) : a(),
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
      children: i ? /* @__PURE__ */ n("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: e }) : /* @__PURE__ */ b(ee, { children: [
        /* @__PURE__ */ n(xt, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ n("span", { className: "mds-filter-chip-label", children: m("dateQuick.other") })
      ] })
    }
  );
}
const _s = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function Aa(e) {
  return e < 10 ? `0${e}` : String(e);
}
function Bt(e) {
  const t = Math.max(0, Math.min(1439, Math.round(e))), r = Math.floor(t / 60), a = t % 60, i = r < 12, o = `${r % 12 === 0 ? 12 : r % 12}:${Aa(a)}`;
  return {
    text: `${o} ${m(i ? "time.am" : "time.pm")}`,
    spoken: `${o} ${m(i ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const st = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function Ys({
  label: e,
  value: t,
  step: r = 15,
  min: a,
  max: i,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: c,
  style: p,
  ref: u,
  ...h
}) {
  const [f, g] = N(!1), k = t !== void 0 ? Bt(t) : void 0, x = [
    "mds-time-field",
    d === "error" ? "mds-time-field--error" : "",
    o ? "mds-time-field--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("span", { ref: u, id: c, style: p, className: x, ...h, children: [
    /* @__PURE__ */ n("span", { className: "mds-time-field-label mds-type-label", children: e }),
    /* @__PURE__ */ n(
      Pa,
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
    f ? /* @__PURE__ */ n(
      Sa,
      {
        label: e,
        value: t,
        step: r,
        min: a,
        max: i,
        onApply: (w) => {
          s?.(w), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function Pa({
  label: e,
  formatted: t,
  disabled: r,
  error: a,
  onOpen: i,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: d, pressProps: l } = C({ onPress: i, disabled: r }), c = t ? m("timePicker.srName", { label: e, time: t.spoken }) : e, p = [
    "mds-text-field-input",
    "mds-picker-field-box",
    d ? "mds-picker-field-box--pressed" : "",
    a ? "mds-time-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ b(
      "button",
      {
        type: "button",
        className: p,
        "aria-label": c,
        disabled: r,
        "data-ds-exempt": "",
        ...l,
        children: [
          t ? /* @__PURE__ */ n("span", { className: "mds-time-field-text", children: t.text }) : /* @__PURE__ */ n("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ n(kr, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    s ? /* @__PURE__ */ n(X, { label: m("sr.clear"), disabled: r, onPress: o, children: /* @__PURE__ */ n(ve, { size: 20 }) }) : null
  ] });
}
function Sa({
  label: e,
  value: t,
  step: r,
  min: a,
  max: i,
  onApply: s,
  onDismiss: o
}) {
  const [d, l] = N(t), [c, p] = N(t !== void 0 && t >= 720 ? "pm" : "am"), u = d !== void 0 ? Bt(d) : void 0, h = c === "am", f = Ba(r), g = (y) => (a === void 0 || y >= a) && (i === void 0 || y <= i), k = (y) => f.some((v) => g(Ee(y, v, h))), x = (y) => st.some((v) => g(Ee(v, y, h))), w = () => {
    d !== void 0 && s(d);
  };
  return /* @__PURE__ */ b(re, { variant: "form", label: e, onDismiss: o, children: [
    /* @__PURE__ */ n("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ n("span", { className: "mds-time-sheet-value mds-type-number-lg", children: u ? u.text : m("money.missing") }) }),
    /* @__PURE__ */ n(
      At,
      {
        label: m("time.periodGroup"),
        leading: [
          { value: "am", label: m("time.am") },
          { value: "pm", label: m("time.pm") }
        ],
        value: c,
        onChange: (y) => {
          if (p(y === "pm" ? "pm" : "am"), d === void 0) return;
          const v = Math.floor(d / 60), M = v % 12 === 0 ? 12 : v % 12, S = y === "pm" ? 12 : 0, A = M % 12 + S;
          l(A * 60 + d % 60);
        }
      }
    ),
    /* @__PURE__ */ n(
      ot,
      {
        title: m("time.hour"),
        options: st.map((y) => ({
          value: String(y),
          label: String(y),
          disabled: !k(y)
        })),
        selected: d === void 0 ? void 0 : String(Math.floor(d / 60) % 12 === 0 ? 12 : Math.floor(d / 60) % 12),
        onChange: (y) => {
          const v = Number.parseInt(y, 10), M = d === void 0 ? 0 : d % 60;
          l(Ee(v, M, h));
        }
      }
    ),
    /* @__PURE__ */ n(
      ot,
      {
        title: m("time.minutes"),
        options: f.map((y) => ({
          value: String(y),
          label: y < 10 ? `0${y}` : String(y),
          disabled: !x(y)
        })),
        selected: d === void 0 ? void 0 : String(d % 60),
        onChange: (y) => {
          const v = Number.parseInt(y, 10), M = d === void 0 ? 12 : Math.floor(d / 60);
          l(M * 60 + v);
        }
      }
    ),
    /* @__PURE__ */ n($e, { label: m("timePicker.apply"), onPress: w, disabled: d === void 0, leading: !0 })
  ] });
}
function Ee(e, t, r) {
  return (e % 12 + (r ? 0 : 12)) * 60 + t;
}
function Ba(e) {
  const t = e > 0 && 60 % e === 0 ? e : 15;
  return Array.from({ length: 60 / t }, (r, a) => a * t);
}
function ot({
  title: e,
  options: t,
  selected: r,
  onChange: a
}) {
  return /* @__PURE__ */ b("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ n("span", { className: "mds-time-slot-title mds-type-label-strong", children: e }),
    /* @__PURE__ */ n("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": e, children: t.map((i) => /* @__PURE__ */ n(
      Ha,
      {
        option: i,
        selected: i.value === r,
        onChange: a
      },
      i.value
    )) })
  ] });
}
function Ha({
  option: e,
  selected: t,
  onChange: r
}) {
  const { isPressed: a, pressProps: i } = C({ onPress: () => r(e.value), disabled: e.disabled }), s = [
    "mds-filter-chip",
    "mds-time-slot-chip",
    t ? "mds-filter-chip--selected" : "",
    a ? "mds-filter-chip--pressed" : ""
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
const Gs = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function Ma(e) {
  return e === 1 ? m("duration.hourOne") : e === 2 ? m("duration.hourTwo") : `${e} ${e >= 3 && e <= 10 ? m("duration.hourFew") : m("duration.hourMany")}`;
}
function Ta(e) {
  return e === 1 ? m("duration.minuteOne") : e === 2 ? m("duration.minuteTwo") : `${e} ${e >= 3 && e <= 10 ? m("duration.minuteFew") : m("duration.minuteMany")}`;
}
function Ye(e) {
  const t = Math.max(0, Math.min(1440, Math.round(e))), r = Math.floor(t / 60), a = t % 60, i = [];
  return r > 0 && i.push(Ma(r)), a === 30 && r > 0 ? i.push(m("duration.half")) : a > 0 && i.push(`${r > 0 ? m("duration.and") : ""}${Ta(a)}`), i.join(" ");
}
const Ca = [15, 30, 45, 60, 90, 120, 180, 240];
function qs({
  label: e,
  value: t,
  min: r = 15,
  max: a = 720,
  step: i = 15,
  onChange: s,
  disabled: o = !1,
  className: d,
  id: l,
  style: c,
  ref: p,
  ...u
}) {
  const [h, f] = N(!1), g = [
    "mds-duration-field",
    o ? "mds-duration-field--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("span", { ref: p, id: l, style: c, className: g, ...u, children: [
    /* @__PURE__ */ n("span", { className: "mds-duration-field-label mds-type-label", children: e }),
    /* @__PURE__ */ n(
      Za,
      {
        label: e,
        text: t !== void 0 ? Ye(t) : void 0,
        disabled: o,
        onOpen: () => f(!0),
        hasValue: t !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    h ? /* @__PURE__ */ n(
      ja,
      {
        label: e,
        value: t,
        min: r,
        max: a,
        step: i,
        onApply: (k) => {
          s?.(k), f(!1);
        },
        onDismiss: () => f(!1)
      }
    ) : null
  ] });
}
function Za({
  label: e,
  text: t,
  disabled: r,
  onOpen: a,
  hasValue: i,
  onClearValue: s
}) {
  const { isPressed: o, pressProps: d } = C({ onPress: a, disabled: r }), l = t ? m("durationPicker.srName", { label: e, duration: t }) : e, c = [
    "mds-text-field-input",
    "mds-picker-field-box",
    o ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        className: c,
        "aria-label": l,
        disabled: r,
        "data-ds-exempt": "",
        ...d,
        children: /* @__PURE__ */ n("span", { className: "mds-duration-field-text", children: t ?? "" })
      }
    ),
    i ? /* @__PURE__ */ n(X, { label: m("sr.clear"), disabled: r, onPress: s, children: /* @__PURE__ */ n(ve, { size: 20 }) }) : null
  ] });
}
function ja({
  label: e,
  value: t,
  min: r,
  max: a,
  step: i,
  onApply: s,
  onDismiss: o
}) {
  const [d, l] = N(t), c = d !== void 0 ? Ye(d) : void 0;
  return /* @__PURE__ */ b(re, { label: e, onDismiss: o, children: [
    /* @__PURE__ */ n("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ n("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: c ?? m("money.missing") }) }),
    /* @__PURE__ */ n("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": m("duration.common"), children: Ca.map((p) => /* @__PURE__ */ n(
      $a,
      {
        label: Ye(p),
        selected: d === p,
        onChange: () => l(p)
      },
      p
    )) }),
    /* @__PURE__ */ b("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ n("span", { className: "mds-duration-other-title mds-type-label-strong", children: m("duration.other") }),
      /* @__PURE__ */ n(
        Jr,
        {
          label: m("duration.other"),
          value: d,
          min: r,
          max: a,
          step: i,
          onChange: (p) => l(Math.min(Math.max(p, r), a))
        }
      ),
      /* @__PURE__ */ n("span", { className: "mds-visually-hidden", "aria-live": "polite", children: c ?? "" }),
      /* @__PURE__ */ n("span", { className: "mds-duration-other-text mds-type-body", children: c ?? "" })
    ] }),
    /* @__PURE__ */ n(
      $e,
      {
        label: m("durationPicker.apply"),
        onPress: () => d !== void 0 && s(d),
        disabled: d === void 0,
        leading: !0
      }
    )
  ] });
}
function $a({
  label: e,
  selected: t,
  onChange: r
}) {
  const { isPressed: a, pressProps: i } = C({ onPress: r }), s = [
    "mds-filter-chip",
    "mds-duration-common-chip",
    t ? "mds-filter-chip--selected" : "",
    a ? "mds-filter-chip--pressed" : ""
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
const Us = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function Va({
  label: e,
  trailing: t,
  className: r,
  id: a,
  style: i,
  ref: s,
  ...o
}) {
  return /* @__PURE__ */ b(
    "div",
    {
      ref: s,
      id: a,
      style: i,
      className: ["mds-empty-state", r].filter(Boolean).join(" "),
      ...o,
      children: [
        /* @__PURE__ */ n("p", { className: "mds-empty-state-sentence", children: e }),
        t ? /* @__PURE__ */ n("div", { className: "mds-empty-state-action", children: t }) : null
      ]
    }
  );
}
const Ws = ["default", "withAction"], Ia = {
  done: Un,
  waiting: Kn
};
function Fa(e) {
  let t = e.trim().split(/\s+/)[0];
  const r = String.fromCodePoint(1575, 1604);
  return t.length > r.length && t.startsWith(r) && (t = t.slice(r.length)), t ? Array.from(t)[0] : void 0;
}
function Ve({
  size: e = "md",
  variant: t = "surface",
  value: r,
  tone: a,
  children: i,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const p = a === "done" || a === "waiting" ? Ia[a] : null, u = i ? void 0 : r ? Fa(r) : void 0, h = [
    "mds-entity-mark",
    `mds-entity-mark--${e}`,
    t === "canvas" ? "mds-entity-mark--canvas" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("span", { ref: l, id: o, style: d, className: h, "aria-hidden": "true", ...c, children: [
    i ?? (u ? /* @__PURE__ */ n("span", { className: "mds-entity-mark-initial", children: u }) : null),
    p ? /* @__PURE__ */ n("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ n(p, { size: 14 }) }) : null
  ] });
}
const Ks = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImageRule"
];
function dt(e) {
  return e != null && typeof e != "string";
}
function Ht({
  leading: e,
  tone: t,
  label: r,
  caption: a,
  value: i,
  trailing: s,
  onPress: o,
  landed: d = !1,
  disabled: l = !1,
  className: c,
  id: p,
  style: u,
  ref: h,
  ...f
}) {
  const { isPressed: g, pressProps: k } = C({ onPress: () => o?.(), disabled: l }), x = o !== void 0, w = [
    "mds-object-row",
    dt(e) ? "mds-object-row--icon" : "",
    g ? "mds-object-row--pressed" : "",
    d ? "mds-object-row--landed" : "",
    l ? "mds-object-row--disabled" : "",
    x ? "" : "mds-object-row--passive",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    x ? "button" : "div",
    {
      ref: h,
      id: p,
      style: u,
      type: x ? "button" : void 0,
      className: w,
      disabled: x ? l : void 0,
      ...x ? k : {},
      ...f,
      children: [
        dt(e) ? (
          /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
             icon 20 in text-secondary — no 44 mark box, a row-plain height. */
          /* @__PURE__ */ n("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: e })
        ) : /* @__PURE__ */ n(Ve, { size: "md", tone: t, value: typeof e == "string" ? e : r }),
        /* @__PURE__ */ b("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ n("span", { className: "mds-object-row-title mds-type-body-strong", children: r }),
          a ? /* @__PURE__ */ n("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        i !== void 0 || s ? /* @__PURE__ */ b("span", { className: "mds-object-row-end", children: [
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
const Qs = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function se({
  variant: e,
  className: t,
  id: r,
  style: a,
  ref: i,
  ...s
}) {
  return /* @__PURE__ */ n(
    "span",
    {
      ref: i,
      id: r,
      style: a,
      "aria-hidden": "true",
      className: ["mds-skeleton", `mds-skeleton--${e}`, t].filter(Boolean).join(" "),
      ...s
    }
  );
}
const Xs = ["body", "caption", "hero", "mark"], Da = [0, 1, 2];
function Js({
  label: e,
  value: t,
  items: r = [],
  mode: a = "client",
  loading: i = !1,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: l,
  id: c,
  style: p,
  ref: u,
  ...h
}) {
  const [f, g] = N(!1), k = [
    "mds-party-field",
    d === "error" ? "mds-party-field--error" : "",
    o ? "mds-party-field--disabled" : "",
    l
  ].filter(Boolean).join(" "), x = t !== void 0 ? m("party.srName", { label: e, name: t.label }) : m("party.srNone", { label: e });
  return /* @__PURE__ */ b("span", { ref: u, id: c, style: p, className: k, ...h, children: [
    /* @__PURE__ */ n("span", { className: "mds-party-field-label mds-type-label", children: e }),
    /* @__PURE__ */ n(
      La,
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
    f ? /* @__PURE__ */ n(
      Ea,
      {
        label: e,
        value: t,
        items: r,
        mode: a,
        loading: i,
        onPick: (w) => {
          s?.(w), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function La({
  name: e,
  party: t,
  disabled: r,
  error: a,
  onOpen: i,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: d, pressProps: l } = C({ onPress: i, disabled: r }), c = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    d ? "mds-picker-field-box--pressed" : "",
    a ? "mds-party-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        className: c,
        "aria-label": e,
        disabled: r,
        ...l,
        children: t ? /* @__PURE__ */ b(ee, { children: [
          /* @__PURE__ */ n(Ve, { size: "sm", value: t.label }),
          /* @__PURE__ */ n("span", { className: "mds-party-field-name mds-type-body", children: t.label })
        ] }) : /* @__PURE__ */ n("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    s ? /* @__PURE__ */ n(X, { label: m("sr.clear"), disabled: r, onPress: o, children: /* @__PURE__ */ n(ve, { size: 20 }) }) : null
  ] });
}
function Ea({
  label: e,
  value: t,
  items: r,
  mode: a,
  loading: i,
  onPick: s,
  onDismiss: o
}) {
  const [d, l] = N(""), c = F(null);
  Y(() => {
    c.current?.querySelector("input")?.focus();
  }, []);
  const p = d.trim().toLowerCase(), u = p ? r.filter((k) => k.label.toLowerCase().includes(p)) : r, h = p && r.some((k) => k.label.trim().toLowerCase() === p), f = d.trim(), g = f !== "" && !h;
  return /* @__PURE__ */ n(re, { label: e, onDismiss: o, children: /* @__PURE__ */ b("div", { ref: c, className: "mds-party-sheet", children: [
    /* @__PURE__ */ n(
      zr,
      {
        label: e,
        placeholder: m("search.in", { area: e }),
        value: d,
        onChange: l
      }
    ),
    i ? /* @__PURE__ */ n("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: Da.map((k) => /* @__PURE__ */ b("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ n(se, { variant: "mark" }),
      /* @__PURE__ */ b("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ n(se, { variant: "body" }),
        /* @__PURE__ */ n(se, { variant: "caption" })
      ] })
    ] }, k)) }) : u.length === 0 && !g ? r.length === 0 ? /* @__PURE__ */ n(Va, { label: m("party.empty") }) : null : /* @__PURE__ */ b("div", { className: "mds-party-rows", role: "listbox", "aria-label": e, children: [
      g ? /* @__PURE__ */ n(
        Oa,
        {
          name: f,
          role: a,
          onPick: () => s({ value: f, label: f })
        }
      ) : null,
      u.map((k) => /* @__PURE__ */ n(
        Ra,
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
function Ra({
  party: e,
  selected: t,
  onPick: r
}) {
  const { isPressed: a, pressProps: i } = C({ onPress: r }), s = [
    "mds-party-row",
    a ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n("div", { className: s, role: "option", "aria-selected": t, children: /* @__PURE__ */ n(
    Ht,
    {
      label: e.label,
      caption: e.caption,
      leading: e.label,
      value: e.debt !== void 0 ? /* @__PURE__ */ n(ye, { value: e.debt, debt: "forYou" }) : void 0,
      trailing: t ? /* @__PURE__ */ n(he, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: r,
      ...i
    }
  ) });
}
function Oa({
  name: e,
  role: t,
  onPick: r
}) {
  const { isPressed: a, pressProps: i } = C({ onPress: r }), s = [
    "mds-party-add",
    a ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), o = t === "supplier" ? "party.roleSupplier" : t === "party" ? "party.roleParty" : "party.roleClient", d = m("party.add", { name: e, role: m(o) }), l = m("party.srAdd", { name: e, role: m(o) });
  return /* @__PURE__ */ b(
    "button",
    {
      type: "button",
      className: s,
      "aria-label": l,
      ...i,
      children: [
        /* @__PURE__ */ n("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ n(Se, { size: 20 }) }),
        /* @__PURE__ */ n("span", { className: "mds-party-add-text mds-type-body-strong", children: d })
      ]
    }
  );
}
const eo = [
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
function to({
  label: e,
  items: t,
  value: r,
  direction: a = "out",
  onChange: i,
  disabled: s = !1,
  state: o = "idle",
  className: d,
  id: l,
  style: c,
  ref: p,
  ...u
}) {
  const [h, f] = N(!1), g = [
    "mds-fund-picker",
    o === "error" ? "mds-fund-picker--error" : "",
    s ? "mds-fund-picker--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("div", { ref: p, id: l, style: c, className: g, "data-count": t.length, ...u, children: [
    t.length === 1 ? /* @__PURE__ */ n(za, { fund: t[0], direction: a, disabled: s, onOpen: () => f(!0) }) : t.length <= 4 ? /* @__PURE__ */ n(
      _a,
      {
        label: e,
        items: t,
        value: r,
        disabled: s,
        onChange: i
      }
    ) : /* @__PURE__ */ n(ee, { children: /* @__PURE__ */ n(
      Ga,
      {
        label: e,
        fund: t.find((k) => k.value === r),
        disabled: s,
        onOpen: () => f(!0)
      }
    ) }),
    o === "error" && t.length > 1 && r === void 0 ? /* @__PURE__ */ n("span", { className: "mds-fund-picker-error mds-type-caption", children: m("fund.choose") }) : null,
    h ? /* @__PURE__ */ n(
      qa,
      {
        label: e,
        items: t,
        value: r,
        onPick: (k) => {
          i?.(k), f(!1);
        },
        onDismiss: () => f(!1)
      }
    ) : null
  ] });
}
function za({
  fund: e,
  direction: t,
  disabled: r,
  onOpen: a
}) {
  const { isPressed: i, pressProps: s } = C({ onPress: a, disabled: r }), o = [
    "mds-fund-single",
    i ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("button", { type: "button", className: o, disabled: r, ...s, children: [
    /* @__PURE__ */ n("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: e.leading }),
    /* @__PURE__ */ n("span", { className: "mds-fund-single-prefix mds-type-label", children: m(t === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ n("span", { className: "mds-fund-single-name mds-type-body-strong", children: e.label })
  ] });
}
function _a({
  label: e,
  items: t,
  value: r,
  disabled: a,
  onChange: i
}) {
  const { hidden: s } = de();
  return /* @__PURE__ */ b("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ n("span", { className: "mds-fund-chips-label mds-type-label", children: e }),
    /* @__PURE__ */ n("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": e, children: t.map((o) => /* @__PURE__ */ n(
      Ya,
      {
        fund: o,
        selected: o.value === r,
        hidden: s,
        disabled: a,
        onChange: () => i?.(o.value)
      },
      o.value
    )) })
  ] });
}
function Ya({
  fund: e,
  selected: t,
  hidden: r,
  disabled: a,
  onChange: i
}) {
  const { isPressed: s, pressProps: o } = C({ onPress: i, disabled: a || e.disabled }), d = [
    "mds-filter-chip",
    "mds-fund-chip",
    t ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let l = e.label;
  if (e.balance !== void 0) {
    const c = ge(e.balance, { hidden: r, texts: G() });
    l = m("fund.srChip", { name: l, balance: c.aria });
  }
  return e.disabled && (l = m("fund.srChipDisabled", { name: l })), /* @__PURE__ */ b(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": t,
      "aria-label": l,
      disabled: a || e.disabled,
      "data-ds-exempt": "",
      ...o,
      children: [
        /* @__PURE__ */ n("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: e.leading }),
        /* @__PURE__ */ n("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: e.label }),
        e.balance !== void 0 ? /* @__PURE__ */ n("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ n(ye, { value: e.balance }) }) : null
      ]
    }
  );
}
function Ga({
  label: e,
  fund: t,
  disabled: r,
  onOpen: a
}) {
  const { isPressed: i, pressProps: s } = C({ onPress: a, disabled: r }), o = [
    "mds-text-field-input",
    "mds-picker-field-box",
    i ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ n("span", { className: "mds-fund-field-label mds-type-label", children: e }),
    /* @__PURE__ */ n("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ n("button", { type: "button", className: o, "aria-label": e, disabled: r, ...s, children: t ? /* @__PURE__ */ b(ee, { children: [
      /* @__PURE__ */ n("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: t.leading }),
      /* @__PURE__ */ n("span", { className: "mds-fund-field-name mds-type-body", children: t.label })
    ] }) : /* @__PURE__ */ n("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function qa({
  label: e,
  items: t,
  value: r,
  onPick: a,
  onDismiss: i
}) {
  return /* @__PURE__ */ n(re, { label: e, onDismiss: i, children: /* @__PURE__ */ n("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": e, children: t.map((s) => {
    const o = s.disabled;
    return /* @__PURE__ */ n(
      Ht,
      {
        label: s.label,
        leading: s.leading,
        value: s.balance !== void 0 ? /* @__PURE__ */ n(ye, { value: s.balance }) : void 0,
        trailing: s.value === r ? /* @__PURE__ */ n(he, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: o,
        onPress: o ? void 0 : () => a(s.value)
      },
      s.value
    );
  }) }) });
}
const no = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function Xe({
  label: e,
  caption: t,
  value: r,
  onPress: a,
  onDismiss: i,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const p = F(null);
  return Y(() => {
    p.current?.focus();
  }, []), /* @__PURE__ */ n(
    "div",
    {
      ref: l,
      id: o,
      style: d,
      className: ["mds-confirm-sheet", s].filter(Boolean).join(" "),
      ...c,
      children: /* @__PURE__ */ b(
        re,
        {
          label: e,
          onDismiss: i,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ b("div", { className: "mds-confirm-sheet-head", children: [
              /* @__PURE__ */ n("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ n(Xn, {}) }),
              /* @__PURE__ */ n("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: e }),
              /* @__PURE__ */ n("p", { className: "mds-confirm-sheet-sentence", children: t })
            ] }),
            /* @__PURE__ */ b("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ n(
                me,
                {
                  ref: p,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: i,
                  children: m("button.back")
                }
              ),
              /* @__PURE__ */ n(me, { variant: "danger", className: "mds-confirm-sheet-confirm", onPress: a, children: r })
            ] })
          ]
        }
      )
    }
  );
}
const ro = [
  "default",
  "focused",
  "pressed"
], Ua = {
  done: kt,
  waiting: Cn,
  problem: Ke,
  info: $n
}, Wa = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function Ka({
  tone: e,
  label: t,
  className: r,
  id: a,
  style: i,
  ref: s,
  ...o
}) {
  const d = e === "neutral" ? null : Ua[e], l = ["mds-status-badge", `mds-status-badge--${e}`, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ n("span", { ref: s, id: a, style: i, className: l, ...o, children: /* @__PURE__ */ b("span", { className: "mds-status-badge-content", children: [
    d ? /* @__PURE__ */ n(d, { size: 14 }) : null,
    /* @__PURE__ */ n("span", { className: "mds-status-badge-label", children: t ?? m(Wa[e]) })
  ] }, e) });
}
const ao = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel"
], Qa = 5 * 1024 * 1024, Xa = "image/jpeg,image/png,image/webp", Ja = ["image/jpeg", "image/png", "image/webp"], ei = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function io({
  label: e,
  items: t,
  max: r = 6,
  onChange: a,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: c,
  ...p
}) {
  const [u, h] = N([]), [f, g] = N(void 0), [k, x] = N(void 0), [w, y] = N(void 0), v = F(null), M = ["mds-photo-uploader", i ? "mds-photo-uploader--disabled" : "", o].filter(Boolean).join(" "), S = F(""), [A, j] = N(""), Z = (P) => {
    if (!P || P.length === 0) return;
    const $ = [], D = [];
    for (const L of Array.from(P)) {
      if (L.size > Qa) {
        $.includes("photo.tooBig") || $.push("photo.tooBig");
        continue;
      }
      if (!Ja.includes(L.type)) {
        $.includes("photo.badType") || $.push("photo.badType");
        continue;
      }
      if (t.length + D.length >= r) {
        $.includes("photo.tooMany") || $.push("photo.tooMany");
        continue;
      }
      D.push({ value: `${L.name}-${L.size}`, url: URL.createObjectURL(L), state: "uploading" });
    }
    D.length > 0 ? (h($.filter((L) => L !== "photo.tooMany" || D.length === 0)), S.current = m("photo.srUploading"), j(S.current), a?.([...t, ...D]), $.length > 0 && h($)) : h($);
  }, V = (P, $) => {
    const D = t.findIndex((H) => H.value === P), L = D + $;
    if (D < 0 || L < 0 || L >= t.length) return t;
    const O = [...t];
    return [O[D], O[L]] = [O[L], O[D]], O;
  }, B = t.find((P) => P.value === f);
  return /* @__PURE__ */ b("div", { ref: c, id: d, style: l, className: M, ...p, children: [
    /* @__PURE__ */ b("div", { className: "mds-photo-grid", role: "list", "aria-label": e, children: [
      t.length < r ? /* @__PURE__ */ n(
        ti,
        {
          disabled: i,
          onOpen: () => v.current?.click()
        }
      ) : null,
      t.map((P, $) => /* @__PURE__ */ n(
        ni,
        {
          item: P,
          index: $,
          total: t.length,
          disabled: i,
          dragging: w === P.value,
          onMenu: () => g(P.value),
          onRetry: () => a?.(
            t.map((D) => D.value === P.value ? { ...D, state: "uploading" } : D)
          ),
          onDragStart: () => y(P.value),
          onDragOver: (D) => {
            if (D !== P.value) {
              const L = t.findIndex((H) => H.value === P.value), O = t.findIndex((H) => H.value === D);
              if (L >= 0 && O >= 0) {
                const H = [...t];
                [H[L], H[O]] = [H[O], H[L]], a?.(H);
              }
            }
          },
          onDragEnd: () => y(void 0)
        },
        P.value
      ))
    ] }),
    u.length > 0 ? /* @__PURE__ */ n("div", { className: "mds-photo-rejections", children: u.map((P) => /* @__PURE__ */ n("span", { className: "mds-photo-rejection mds-type-caption", children: m(ei[P]) }, P)) }) : null,
    s === "error" && t.length === 0 ? /* @__PURE__ */ n("span", { className: "mds-photo-error mds-type-caption", children: m("photo.needOne") }) : null,
    /* @__PURE__ */ n("span", { className: "mds-visually-hidden", "aria-live": "polite", children: A }),
    /* @__PURE__ */ n(
      "input",
      {
        ref: v,
        type: "file",
        accept: Xa,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: i,
        onChange: (P) => {
          Z(P.target.files), P.target.value = "";
        }
      }
    ),
    B ? /* @__PURE__ */ n(re, { label: e, onDismiss: () => g(void 0), children: /* @__PURE__ */ b("div", { className: "mds-photo-menu", role: "menu", "aria-label": e, children: [
      Re(B, t) > 0 ? /* @__PURE__ */ n(Pe, { label: m("photo.makeCover"), onPress: () => {
        a?.([B, ...t.filter((P) => P.value !== B.value)]), g(void 0);
      } }) : null,
      Re(B, t) > 0 ? /* @__PURE__ */ n(Pe, { label: m("photo.moveEarlier"), onPress: () => {
        a?.(V(B.value, -1)), g(void 0);
      } }) : null,
      Re(B, t) < t.length - 1 ? /* @__PURE__ */ n(Pe, { label: m("photo.moveLater"), onPress: () => {
        a?.(V(B.value, 1)), g(void 0);
      } }) : null,
      /* @__PURE__ */ n(Pe, { label: m("photo.delete"), danger: !0, onPress: () => {
        x(B.value), g(void 0);
      } })
    ] }) }) : null,
    k ? /* @__PURE__ */ n(
      Xe,
      {
        label: m("photo.confirmTitle"),
        caption: m("photo.confirmCaption"),
        value: m("photo.delete"),
        onPress: () => {
          a?.(t.filter((P) => P.value !== k)), x(void 0);
        },
        onDismiss: () => x(void 0)
      }
    ) : null
  ] });
}
function Re(e, t) {
  return t.findIndex((r) => r.value === e.value);
}
function ti({ disabled: e, onOpen: t }) {
  const { isPressed: r, pressProps: a } = C({ onPress: t, disabled: e }), i = [
    "mds-photo-tile",
    "mds-photo-add",
    r ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "button",
    {
      type: "button",
      className: i,
      "aria-label": m("photo.add"),
      disabled: e,
      "data-ds-check": "photo-uploader",
      ...a,
      children: [
        /* @__PURE__ */ n(vr, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ n("span", { className: "mds-photo-add-label mds-type-caption-strong", children: m("photo.add") })
      ]
    }
  );
}
function ni({
  item: e,
  index: t,
  total: r,
  disabled: a,
  dragging: i,
  onMenu: s,
  onRetry: o,
  onDragStart: d,
  onDragOver: l,
  onDragEnd: c
}) {
  const p = t === 0, u = e.state === "uploading", h = e.state === "failed", f = p ? m("photo.srTileCover", { index: t + 1, total: r, cover: m("photo.cover") }) : m("photo.srTile", { index: t + 1, total: r }), { pressProps: g } = C({
    onPress: () => {
    },
    onLongPress: d,
    disabled: a || u
  }), k = [
    "mds-photo-tile",
    "mds-photo-photo",
    u ? "mds-photo-photo--uploading" : "",
    h ? "mds-photo-photo--failed" : "",
    i ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return Y(() => {
    if (h) {
      const x = document.createElement("span");
      x.className = "mds-visually-hidden", x.setAttribute("role", "alert"), x.textContent = m("photo.srFailed"), document.body.appendChild(x);
      const w = window.setTimeout(() => x.remove(), 100);
      return () => {
        window.clearTimeout(w), x.remove();
      };
    }
  }, [h]), /* @__PURE__ */ b(
    "div",
    {
      className: k,
      role: "listitem",
      "aria-label": h ? m("photo.srTileFailed", { name: f }) : f,
      onPointerOver: i ? (x) => {
        const w = x.currentTarget.dataset.photo;
        w && l(w);
      } : void 0,
      "data-photo": e.value,
      children: [
        /* @__PURE__ */ n("div", { className: "mds-photo-frame", ...i ? {} : g, onPointerUp: i ? c : void 0, children: e.url ? /* @__PURE__ */ n("img", { src: e.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ n("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        p ? /* @__PURE__ */ n("span", { className: "mds-photo-cover", children: /* @__PURE__ */ n(Ka, { tone: "neutral", label: m("photo.cover") }) }) : null,
        !u && !h ? /* @__PURE__ */ n("span", { className: "mds-photo-more", children: /* @__PURE__ */ n(X, { label: m("photo.more"), onPress: s, disabled: a, children: /* @__PURE__ */ n("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ n(Gn, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        h ? /* @__PURE__ */ n("span", { className: "mds-photo-retry", children: /* @__PURE__ */ n(X, { label: m("photo.retry"), onPress: o, disabled: a, children: /* @__PURE__ */ n("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ n(Dn, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function Pe({ label: e, danger: t, onPress: r }) {
  const { isPressed: a, pressProps: i } = C({ onPress: r }), s = [
    "mds-photo-menu-row",
    t ? "mds-photo-menu-row--danger" : "",
    a ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n("button", { type: "button", role: "menuitem", className: s, ...i, children: /* @__PURE__ */ n("span", { className: "mds-photo-menu-label mds-type-body-strong", children: e }) });
}
const so = [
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
], lt = 60, ri = 50, ai = [0.4, 0.7, 1, 0.6, 0.35];
function oo({
  value: e,
  state: t = "idle",
  onChange: r,
  disabled: a = !1,
  permissionDenied: i = !1,
  supported: s = !0,
  className: o,
  id: d,
  style: l,
  ref: c,
  ...p
}) {
  const [u, h] = N(!1), [f, g] = N(0), [k, x] = N(!0), [w, y] = N(void 0), v = F(null), M = ["mds-voice-input", a ? "mds-voice-input--disabled" : "", o].filter(Boolean).join(" "), [S, A] = N("");
  Y(() => {
    if (!u) return;
    const P = window.setInterval(() => {
      g(($) => $ + 1 >= lt ? (h(!1), y(m("voice.endedAtMinute")), A(m("voice.endedAtMinute")), lt) : $ + 1);
    }, 1e3);
    return () => window.clearInterval(P);
  }, [u]), Y(() => {
    !u && f > 0 && v.current?.focus();
  }, [u, f]);
  const j = () => {
    g(0), x(!0), y(void 0), h(!0), A(m("voice.started"));
  }, Z = () => {
    h(!1), (e === void 0 || e === "") && x(!1), A(m("voice.ended"));
  }, V = `${Math.floor(f / 60)}:${String(f % 60).padStart(2, "0")}`, B = f >= ri;
  return /* @__PURE__ */ b("div", { ref: c, id: d, style: l, className: M, ...p, children: [
    u ? /* @__PURE__ */ b("div", { className: "mds-voice-bar", role: "status", "aria-label": m("voice.recording"), children: [
      /* @__PURE__ */ n("span", { className: "mds-voice-wave", "aria-hidden": "true", children: ai.map((P, $) => /* @__PURE__ */ n("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": P }, $)) }),
      /* @__PURE__ */ n("span", { className: "mds-voice-live mds-type-body", children: m("voice.recordingWord") }),
      /* @__PURE__ */ b("span", { className: B ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        V,
        B ? ` ${m("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ n(X, { label: m("voice.stop"), onPress: Z, children: /* @__PURE__ */ n(Ar, { size: 24 }) })
    ] }) : /* @__PURE__ */ b("div", { className: "mds-voice-row", children: [
      s ? /* @__PURE__ */ n(X, { label: m("voice.start"), onPress: j, disabled: a || t === "loading", children: /* @__PURE__ */ n(wr, { size: 24 }) }) : null,
      e !== void 0 || !k || f > 0 ? /* @__PURE__ */ b("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ n(
          Yr,
          {
            label: m("voice.review"),
            value: e ?? "",
            onChange: r,
            disabled: a,
            ref: v
          }
        ),
        /* @__PURE__ */ n(me, { variant: "primary", onPress: () => {
        }, disabled: e === void 0 || e === "", children: m("voice.send") })
      ] }) : null
    ] }),
    k ? null : /* @__PURE__ */ n("span", { className: "mds-voice-note mds-type-caption", children: m("voice.heardNothing") }),
    w ? /* @__PURE__ */ n("span", { className: "mds-voice-note mds-type-caption", children: w }) : null,
    i ? /* @__PURE__ */ n("span", { className: "mds-voice-note mds-type-caption", children: m("voice.permission") }) : null,
    /* @__PURE__ */ n("span", { className: "mds-visually-hidden", "aria-live": "polite", children: S })
  ] });
}
const lo = [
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
], ct = xe("quality.slide-confirm-ratio"), ii = xe("motion.hold-confirm.ms"), si = xe("motion.press-cancel-px");
function oi() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const di = { max: 0, direction: "rtl" };
function co({
  label: e,
  onChange: t,
  disabled: r = !1,
  state: a = "idle",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = F(null), p = F(null), [u, h] = N(0), [f, g] = N(!1), [k, x] = N(!1), [w, y] = N(!1), [v, M] = N(di), [S, A] = N(!1), j = F({ x: 0, moved: !1 }), Z = F(void 0), V = U(() => {
    const I = c.current?.getBoundingClientRect(), J = p.current?.getBoundingClientRect();
    if (!I || !J || I.width <= J.width) return v;
    const ie = {
      max: I.width - J.width,
      direction: window.getComputedStyle(c.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (ie.max !== v.max || ie.direction !== v.direction) && M(ie), ie;
  }, [v]);
  ze(() => {
    V();
  }), ze(() => {
    if (typeof ResizeObserver > "u") return;
    const I = new ResizeObserver(() => V());
    return c.current && I.observe(c.current), () => I.disconnect();
  }, [V]);
  const B = a !== "idle", [P, $] = N(B);
  P !== B && ($(B), B || (h(0), A(!1))), Y(
    () => () => window.clearTimeout(Z.current),
    []
  );
  const D = () => {
    window.clearTimeout(Z.current), x(!1), y(!1), A(!0), j.current.moved = !0;
    const I = V();
    h(I.max), t?.();
  }, L = () => {
    x(!0), Z.current = window.setTimeout(() => {
      D();
    }, ii);
  }, O = () => {
    window.clearTimeout(Z.current), x(!1);
  }, H = (I) => {
    r || a !== "idle" || (V(), j.current = { x: I.clientX, moved: !1 }, A(!1), g(!0), I.currentTarget.setPointerCapture?.(I.pointerId), L());
  }, E = (I) => {
    if (!f) return;
    const J = I.clientX - j.current.x;
    Math.abs(J) > si && (j.current.moved = !0, O());
    const ie = v.direction === "rtl" ? -J : J, $t = Math.min(Math.max(ie, 0), v.max);
    h($t);
  }, q = (I, J) => {
    if (!f || (I.currentTarget.releasePointerCapture?.(I.pointerId), g(!1), O(), S)) return;
    const ie = v.max > 0 ? u / v.max : 0;
    J && ie >= ct ? (h(v.max), D()) : (J || (j.current.moved = !1), h(0));
  }, ue = () => {
    if (j.current.moved) {
      j.current.moved = !1;
      return;
    }
    r || a !== "idle" || f || S || (O(), y(!0));
  }, ne = (I) => {
    c.current = I, typeof d == "function" ? d(I) : d && (d.current = I);
  }, T = B || S ? v.max : u, z = v.max > 0 ? T / v.max : 0, ae = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    a !== "idle" ? `mds-slide-confirm--${a}` : "",
    r ? "mds-slide-confirm--disabled" : "",
    f ? "mds-slide-confirm--dragging" : "",
    k ? "mds-slide-confirm--holding" : "",
    !B && !S && z >= ct && v.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    i
  ].filter(Boolean).join(" "), Ae = {
    transform: `translateX(${(v.direction === "rtl" ? -1 : 1) * T}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: f || oi() ? "none" : "transform var(--mds-motion-standard-ms) var(--mds-motion-standard-ease)"
  };
  return /* @__PURE__ */ b(ee, { children: [
    /* @__PURE__ */ b(
      "button",
      {
        ref: ne,
        type: "button",
        id: s,
        style: o,
        className: ae,
        disabled: r,
        "aria-disabled": B || void 0,
        "aria-busy": a === "loading" || void 0,
        "aria-label": m("slide.srName", { label: e }),
        onClick: ue,
        ...l,
        children: [
          /* @__PURE__ */ n(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - z, 0)) },
              children: e
            }
          ),
          /* @__PURE__ */ b(
            "span",
            {
              ref: p,
              className: "mds-slide-confirm-handle",
              style: Ae,
              onPointerDown: H,
              onPointerMove: E,
              onPointerUp: (I) => q(I, !0),
              onPointerCancel: (I) => q(I, !1),
              children: [
                k ? /* @__PURE__ */ n("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ n("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                a === "loading" ? /* @__PURE__ */ n("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : a === "done" ? /* @__PURE__ */ n("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ n(he, { size: 24 }) }) : /* @__PURE__ */ n(Ue, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    w ? /* @__PURE__ */ n(
      Xe,
      {
        label: e,
        caption: m("slide.confirmCaption"),
        value: m("slide.confirmValue"),
        onPress: D,
        onDismiss: () => y(!1)
      }
    ) : null
  ] });
}
const mo = [
  "default",
  "idle",
  "dragging",
  "past-confirm-ratio",
  "hold-filling",
  "loading",
  "done",
  "disabled"
];
function Mt({
  children: e,
  label: t,
  trailing: r,
  density: a = "regular",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = [
    "mds-surface",
    a === "list" ? "mds-surface--list" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("div", { ref: d, id: s, style: o, className: c, ...l, children: [
    t || r ? /* @__PURE__ */ b("div", { className: "mds-surface-header", children: [
      t ? /* @__PURE__ */ n("h3", { className: "mds-surface-title", children: t }) : null,
      r ? /* @__PURE__ */ n("div", { className: "mds-surface-action", children: r }) : null
    ] }) : null,
    e
  ] });
}
const uo = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list"
];
function mt({
  label: e,
  caption: t,
  value: r,
  onChange: a,
  placeholder: i,
  state: s = "idle",
  disabled: o = !1,
  optional: d = !1,
  className: l,
  id: c,
  style: p,
  ref: u,
  ...h
}) {
  const f = [
    "mds-field",
    "mds-text-field",
    s === "error" ? "mds-text-field--error" : "",
    o ? "mds-text-field--disabled mds-field--disabled" : "",
    l
  ].filter(Boolean).join(" "), g = c ? `${c}-input` : void 0;
  return /* @__PURE__ */ b("span", { ref: u, id: c, style: p, className: f, ...h, children: [
    /* @__PURE__ */ b("label", { className: "mds-text-field-label mds-type-label", htmlFor: g, children: [
      e,
      d ? /* @__PURE__ */ n("span", { className: "mds-text-field-optional mds-type-caption", children: m("field.optional") }) : null
    ] }),
    /* @__PURE__ */ n(
      "input",
      {
        id: g,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: r,
        disabled: o,
        placeholder: i,
        "aria-label": c ? void 0 : e,
        "aria-invalid": s === "error" || void 0,
        onChange: (k) => a?.(k.target.value)
      }
    ),
    t ? /* @__PURE__ */ b("span", { className: s === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      s === "error" ? /* @__PURE__ */ n(Ke, { size: 14 }) : null,
      t
    ] }) : null
  ] });
}
const ho = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function Oe(e) {
  let t = 0;
  return e.map((r) => {
    const a = Math.max(1, t + 1);
    return t = r.to ?? a, { ...r, from: a };
  });
}
const li = /\D+/g;
function ci(e) {
  const t = e.replace(li, "");
  if (!t) return;
  const r = Number.parseInt(t, 10);
  return Number.isFinite(r) ? r : void 0;
}
function po({
  label: e,
  unit: t,
  items: r,
  onChange: a,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: l,
  ref: c,
  ...p
}) {
  const u = Oe(r), [h, f] = N(null), [g, k] = N(!1), [x, w] = N(""), [y, v] = N(""), [M, S] = N(void 0), [A, j] = N(!1), Z = F(0), V = h === "new" || typeof h == "number" && h === u.length - 1, B = h === "new" ? u.length > 0 && u[u.length - 1]?.to !== void 0 ? u[u.length - 1]?.to + 1 : 1 : typeof h == "number" ? u[h]?.from ?? 1 : 1, P = (T) => {
    const z = typeof T == "number" ? u[T] : void 0;
    w(z?.to !== void 0 ? String(z.to) : ""), v(z && z.price !== null && z.price !== void 0 ? String(z.price) : ""), S(void 0), j(!1), k(!1), f(T);
  }, $ = () => {
    f(null), k(!1);
  }, D = m(h === "new" ? "tier.addRow" : "tier.editRow"), L = () => {
    const T = ci(x);
    return T === void 0 ? (S(V ? void 0 : m("tier.errorNeedEnd")), j(y === "" || Number(y) <= 0), { ok: !1 }) : T <= B ? (S(m("tier.errorBelow", { min: B })), j(y === "" || Number(y) <= 0), { ok: !1 }) : y === "" || Number(y) <= 0 ? (S(void 0), j(!0), { ok: !1 }) : (S(void 0), j(!1), { to: T, ok: !0 });
  }, O = () => {
    const { to: T, ok: z } = L();
    if (!z || h === null) return;
    const ae = Number(y);
    let Ne;
    h === "new" ? (Z.current += 1, Ne = [
      ...u,
      { value: `tier-${Z.current}`, from: 1, to: T, price: ae }
    ]) : Ne = u.map((Ae, I) => I === h ? { ...Ae, to: T, price: ae } : Ae), a?.(Oe(Ne)), $();
  }, H = () => {
    if (h === null || h === "new") return;
    const T = u.filter((z, ae) => ae !== h);
    a?.(Oe(T)), $();
  }, E = (T) => T.to === void 0 ? m("tier.rangeUp", { from: T.from }) : `${m("tier.range", { from: T.from, to: T.to })} ${t}`, q = (T) => {
    const z = T.to === void 0 ? m("tier.srRangeUp", { from: T.from }) : `${m("tier.srRange", { from: T.from, to: T.to })} ${t}`, ae = ge(T.price, { texts: G() }).aria;
    return m("tier.srRow", { range: z, price: ae });
  }, ue = u.length > 0 && u[u.length - 1]?.to === void 0, ne = [
    "mds-price-tier",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    s !== "idle" ? `mds-price-tier--${s}` : "",
    i ? "mds-price-tier--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "div",
    {
      ref: c,
      id: d,
      style: l,
      className: ne,
      role: "group",
      "aria-label": e,
      "aria-busy": s === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...p,
      children: [
        /* @__PURE__ */ n(qt, { hidden: !1, children: s === "loading" ? /* @__PURE__ */ n("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map((T) => /* @__PURE__ */ b("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ n(se, { variant: "body" }),
          /* @__PURE__ */ n(se, { variant: "caption" })
        ] }, T)) }) : u.length === 0 ? /* @__PURE__ */ b(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: i,
            "aria-label": m("tier.addFirst"),
            onClick: () => P("new"),
            children: [
              /* @__PURE__ */ n(Se, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ n("span", { className: "mds-price-tier-row-text mds-type-body", children: m("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ n(Mt, { children: u.map((T, z) => /* @__PURE__ */ b(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row",
            disabled: i,
            "aria-label": q(T),
            "data-ds-check": z === 0 ? "price-tier-row" : void 0,
            onClick: () => P(z),
            children: [
              /* @__PURE__ */ n("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: E(T) }),
              /* @__PURE__ */ n(ye, { value: T.price })
            ]
          },
          T.value
        )) }) }),
        s === "idle" && u.length > 0 && !ue ? /* @__PURE__ */ n(
          me,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: i,
            leading: /* @__PURE__ */ n(Se, { size: 20 }),
            onPress: () => P("new"),
            children: m("tier.addRow")
          }
        ) : null,
        h !== null ? /* @__PURE__ */ n(
          re,
          {
            variant: "form",
            label: D,
            headerActions: h !== "new" ? /* @__PURE__ */ n(
              X,
              {
                label: m("tier.deleteRow"),
                onPress: () => k(!0),
                children: /* @__PURE__ */ n(Sr, { size: 24 })
              }
            ) : void 0,
            onDismiss: $,
            children: /* @__PURE__ */ b("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ n(
                Wr,
                {
                  label: m("tier.price"),
                  value: y,
                  state: A ? "error" : "idle",
                  onChange: (T) => {
                    v(T), j(!1);
                  }
                }
              ),
              /* @__PURE__ */ n(
                mt,
                {
                  label: m("tier.from"),
                  value: String(B),
                  disabled: !0,
                  inputMode: "numeric"
                }
              ),
              /* @__PURE__ */ n(
                mt,
                {
                  label: m("tier.to"),
                  value: x,
                  state: M ? "error" : "idle",
                  caption: M ?? (V ? m("tier.upTo") : void 0),
                  inputMode: "numeric",
                  onChange: (T) => {
                    w(T), S(void 0);
                  }
                }
              ),
              /* @__PURE__ */ n($e, { label: m("tier.saveRow"), onPress: O })
            ] })
          }
        ) : null,
        g ? /* @__PURE__ */ n(
          Xe,
          {
            label: m("tier.confirmTitle"),
            caption: m("tier.confirmCaption"),
            value: m("tier.deleteRow"),
            onPress: H,
            onDismiss: () => k(!1)
          }
        ) : null
      ]
    }
  );
}
const fo = [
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
], mi = "—", ui = 3;
function hi({ item: e }) {
  return e.value === void 0 || e.value === null || e.value === "" ? /* @__PURE__ */ n("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: mi }) : typeof e.value == "string" || typeof e.value == "number" ? /* @__PURE__ */ n("dd", { className: "mds-key-value-value mds-type-body", children: /* @__PURE__ */ n("bdi", { dir: "auto", children: e.value }) }) : /* @__PURE__ */ n("dd", { className: "mds-key-value-value mds-type-body", children: e.value });
}
function bo({
  items: e,
  state: t = "idle",
  className: r,
  id: a,
  style: i,
  ref: s,
  ...o
}) {
  const d = [
    "mds-key-value",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    t !== "idle" ? `mds-key-value--${t}` : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "dl",
    {
      ref: s,
      id: a,
      style: i,
      className: d,
      "aria-busy": t === "loading" || void 0,
      "data-ds-check": "key-value-list",
      ...o,
      children: t === "loading" ? Array.from({ length: ui }, (l, c) => /* @__PURE__ */ b("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ n("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ n(se, { variant: "caption" }) }),
        /* @__PURE__ */ n("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ n(se, { variant: "body" }) })
      ] }, c)) : e.map((l, c) => /* @__PURE__ */ b(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": c === 0 ? "key-value-pair" : void 0,
          children: [
            /* @__PURE__ */ n("dt", { className: "mds-key-value-term mds-type-caption", children: l.label }),
            /* @__PURE__ */ n(hi, { item: l })
          ]
        },
        l.label
      ))
    }
  );
}
const go = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
], Tt = "—", pi = 3;
function Ct(e) {
  return typeof e == "number" ? !0 : It(e) && e.type === ye;
}
function fi(e) {
  const t = e.reduce((a, i) => Math.max(a, i.length), 0), r = [];
  for (let a = 0; a < t; a += 1) {
    let i = !0;
    for (const s of e) {
      const o = s[a];
      if (!(o == null || o === "") && !Ct(o)) {
        i = !1;
        break;
      }
    }
    r.push(i);
  }
  return r;
}
function bi({ cell: e, numeric: t }) {
  const r = t ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return e == null || e === "" ? /* @__PURE__ */ n("td", { className: `${r} mds-data-table-cell--missing`, children: Tt }) : typeof e == "number" ? /* @__PURE__ */ n("td", { className: r, children: /* @__PURE__ */ n("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: e }) }) : typeof e == "string" ? /* @__PURE__ */ n("td", { className: r, children: /* @__PURE__ */ n("bdi", { dir: "auto", className: "mds-data-table-text", children: e }) }) : /* @__PURE__ */ n("td", { className: r, children: e });
}
function ko({
  label: e,
  items: t,
  state: r = "idle",
  className: a,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const [l, c] = N(!1), p = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    l ? "mds-data-table--scrolled" : "",
    a
  ].filter(Boolean).join(" "), u = t.length > 0, h = u ? t[0] : [], f = r === "loading" || r === "empty" ? [] : t.slice(1), g = fi(f), k = r === "empty" || r === "idle" && t.length <= 1, x = Math.max(h.length, 3), w = h.length > 0 ? h.length : 1, y = f.length > 0 && f[0].every((v) => Ct(v));
  return /* @__PURE__ */ n(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: p,
      "aria-busy": r === "loading" || void 0,
      "data-ds-check": "data-table",
      ...d,
      children: /* @__PURE__ */ n(Mt, { className: "mds-data-table-surface", children: /* @__PURE__ */ n(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (v) => c(v.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ b("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ n("caption", { className: "mds-visually-hidden", children: e }),
            u ? /* @__PURE__ */ n("thead", { children: /* @__PURE__ */ n("tr", { children: h.map((v) => /* @__PURE__ */ n("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ n("bdi", { dir: "auto", children: String(v) }) }, String(v))) }) }) : null,
            /* @__PURE__ */ n("tbody", { children: r === "loading" ? Array.from({ length: pi }, (v, M) => /* @__PURE__ */ n("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: x }, (S, A) => /* @__PURE__ */ n("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ n(se, { variant: "body" }) }, A)) }, M)) : k ? /* @__PURE__ */ n("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ n(
              "td",
              {
                colSpan: w,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: Tt
              }
            ) }) : f.map((v, M) => /* @__PURE__ */ n(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": M === 0 && y ? "data-table-row" : void 0,
                children: v.map((S, A) => /* @__PURE__ */ n(bi, { cell: S, numeric: g[A] ?? !1 }, A))
              },
              `${M}-${v.map((S) => typeof S == "object" ? "" : String(S)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const xo = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function vo({
  label: e,
  caption: t,
  selected: r = !1,
  onChange: a,
  children: i,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const p = Ce(), u = [
    "mds-disclosure",
    r ? "mds-disclosure--open" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("div", { ref: l, id: o, style: d, className: u, "data-ds-check": "disclosure", ...c, children: [
    /* @__PURE__ */ b(
      "button",
      {
        type: "button",
        className: "mds-disclosure-head",
        "aria-expanded": r,
        "aria-controls": p,
        onClick: () => a?.(!r),
        children: [
          /* @__PURE__ */ n("span", { className: "mds-disclosure-title mds-type-body-strong", children: e }),
          t ? /* @__PURE__ */ n("span", { className: "mds-disclosure-count", children: t }) : null,
          /* @__PURE__ */ n("span", { className: "mds-disclosure-icon", "aria-hidden": "true", children: /* @__PURE__ */ n(We, { size: 20 }) })
        ]
      }
    ),
    r ? /* @__PURE__ */ n("div", { className: "mds-disclosure-content", id: p, children: i }) : null
  ] });
}
const yo = [
  "default",
  "closed",
  "open",
  "open-with-count"
];
function wo({
  leading: e,
  value: t,
  onChange: r,
  disabled: a = !1,
  label: i,
  className: s,
  id: o,
  style: d,
  ref: l,
  ...c
}) {
  const p = (u) => {
    const h = t.includes(u) ? t.filter((f) => f !== u) : [...t, u];
    r(h);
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
        gi,
        {
          chip: u,
          selected: t.includes(u.value),
          disabled: a || u.disabled === !0,
          onToggle: p
        },
        u.value
      ))
    }
  );
}
function gi({
  chip: e,
  selected: t,
  disabled: r,
  onToggle: a
}) {
  const { isPressed: i, pressProps: s } = C({ onPress: () => a(e.value), disabled: r }), o = [
    "mds-filter-chip",
    t ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "button",
    {
      type: "button",
      className: o,
      "aria-pressed": t === !0,
      disabled: r,
      "data-ds-exempt": r ? void 0 : "",
      ...s,
      children: [
        t ? /* @__PURE__ */ n(he, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ n("span", { className: "mds-filter-chip-label", children: e.label })
      ]
    }
  );
}
const No = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips"
];
function Ao({ children: e, className: t, id: r, style: a, ref: i, ...s }) {
  return /* @__PURE__ */ n(
    "div",
    {
      ref: i,
      id: r,
      style: a,
      className: ["mds-well", t].filter(Boolean).join(" "),
      ...s,
      children: e
    }
  );
}
const Po = [
  "default",
  "inSurface"
];
function So({
  label: e,
  caption: t,
  onPress: r,
  children: a,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = a == null, { isPressed: p, pressProps: u } = C({ onPress: () => r?.(), disabled: c }), h = !c && r !== void 0, f = ["mds-section", i].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("section", { ref: d, id: s, style: o, className: f, ...l, children: [
    /* @__PURE__ */ b("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ n("h2", { className: "mds-section-title mds-type-title-section", children: e }),
      t !== void 0 ? /* @__PURE__ */ n("span", { className: "mds-section-count", children: t }) : null,
      h ? /* @__PURE__ */ b(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", p ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...u,
          children: [
            /* @__PURE__ */ n("span", { className: "mds-section-see-all-label", children: m("button.all") }),
            /* @__PURE__ */ n(Ue, { size: 16, className: "mds-section-see-all-icon" })
          ]
        }
      ) : null
    ] }),
    a
  ] });
}
const Bo = [
  "default",
  "withCount",
  "withSeeAll",
  "empty"
], Te = 80, Zt = oe.size["dot-signal"] / 2, ki = oe.border["signal-line"], pe = Zt + ki / 2;
function xi(e, t) {
  const r = e.length, a = Math.min(...e), s = Math.max(...e) - a, o = (c) => r === 1 ? Te - pe : pe + c / (r - 1) * (Te - 2 * pe), d = (c) => s === 0 ? t / 2 : pe + (1 - (c - a) / s) * (t - 2 * pe);
  return { points: e.map((c, p) => `${o(p).toFixed(2)},${d(c).toFixed(2)}`).join(" "), endX: o(r - 1), endY: d(e[r - 1]) };
}
function jt({
  values: e,
  lineClassName: t,
  dotClassName: r,
  hidden: a = !1,
  height: i,
  fullWidth: s = !1
}) {
  const o = i ?? oe.size["sparkline-height"], d = !a && e.length >= 1 ? xi(e, o) : null;
  return /* @__PURE__ */ b(
    "svg",
    {
      viewBox: `0 0 ${Te} ${o}`,
      width: s ? "100%" : Te,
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
              className: r,
              d: `M ${d.endX.toFixed(2)} ${d.endY.toFixed(2)} L ${d.endX.toFixed(2)} ${d.endY.toFixed(2)}`,
              strokeWidth: oe.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ n("circle", { className: r, cx: d.endX, cy: d.endY, r: Zt }) : null
      ]
    }
  );
}
function Ho({
  leading: e,
  label: t,
  state: r = !1,
  caption: a,
  value: i,
  trailing: s,
  draft: o,
  tone: d = "start",
  onPress: l,
  disabled: c = !1,
  className: p,
  id: u,
  style: h,
  ref: f,
  ...g
}) {
  const { isPressed: k, pressProps: x } = C({ onPress: () => l?.(), disabled: c }), { hidden: w } = de(), y = o !== void 0, v = i != null && typeof i != "string", M = i === void 0 ? G().missingGlyph : v ? i : w && y ? G().hiddenGlyph : i, S = [
    "mds-tile",
    `mds-tile--${d}`,
    k ? "mds-tile--pressed" : "",
    c ? "mds-tile--disabled" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "button",
    {
      ref: f,
      id: u,
      style: h,
      type: "button",
      className: S,
      disabled: c,
      "data-ds-exempt": c ? void 0 : "",
      ...x,
      ...g,
      children: [
        /* @__PURE__ */ b("span", { className: "mds-tile-header", children: [
          e ? /* @__PURE__ */ n("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: e }) : null,
          /* @__PURE__ */ n("span", { className: "mds-tile-header-label mds-type-label", children: t }),
          r ? /* @__PURE__ */ n("span", { className: "mds-tile-dot", role: "img", "aria-label": a ?? "" }) : null
        ] }),
        /* @__PURE__ */ b("span", { className: "mds-tile-content", children: [
          o ? /* @__PURE__ */ n("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ n(
            jt,
            {
              values: o,
              hidden: w,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          /* @__PURE__ */ n("span", { className: "mds-tile-value", children: v ? M : /* @__PURE__ */ n("bdi", { dir: "ltr", children: M }) }),
          s ? /* @__PURE__ */ n("span", { className: "mds-tile-line mds-type-caption", children: s }) : null
        ] })
      ]
    }
  );
}
const Mo = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function vi(e) {
  const t = e.indexOf(".");
  return t === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, t), cents: e.slice(t) };
}
function yi({ value: e }) {
  const { hidden: t } = de(), a = e === void 0 ? G().missingGlyph : t ? G().hiddenGlyph : null, { whole: i, cents: s } = vi(e ?? G().missingGlyph), d = (e ?? "").length > 9 ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero";
  return /* @__PURE__ */ n("span", { className: `mds-hero-value ${d}`, children: /* @__PURE__ */ n("bdi", { dir: "ltr", children: a !== null ? /* @__PURE__ */ n("span", { className: "mds-hero-value-glyph", children: a }) : /* @__PURE__ */ b(ee, { children: [
    /* @__PURE__ */ n("span", { className: "mds-hero-value-whole", children: i }),
    s ? /* @__PURE__ */ n("span", { className: "mds-hero-value-cents", children: s }) : null
  ] }) }) });
}
function wi({ values: e }) {
  const { hidden: t } = de();
  return /* @__PURE__ */ n("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ n(
    jt,
    {
      values: e,
      hidden: t,
      height: oe.size["hero-sparkline-height"],
      fullWidth: !0,
      lineClassName: "mds-hero-sparkline-line",
      dotClassName: "mds-hero-sparkline-dot"
    }
  ) });
}
function To({
  label: e,
  value: t,
  trailing: r,
  direction: a,
  debt: i,
  draft: s,
  onDismiss: o,
  onChange: d,
  className: l,
  id: c,
  style: p,
  ref: u,
  ...h
}) {
  const { isPressed: f, pressProps: g } = C({ onPress: () => o?.() }), { hidden: k } = de(), x = k && t !== void 0, w = ["mds-hero-surface", l].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("section", { ref: u, id: c, style: p, className: w, ...h, children: [
    /* @__PURE__ */ b("header", { className: "mds-hero-header", children: [
      /* @__PURE__ */ n("span", { className: "mds-hero-label", children: e }),
      /* @__PURE__ */ n(Or, { className: "mds-hero-toggle", onChange: d })
    ] }),
    /* @__PURE__ */ b("p", { className: "mds-hero-amount", children: [
      /* @__PURE__ */ b("span", { className: "mds-hero-visual", "aria-hidden": x || void 0, children: [
        /* @__PURE__ */ n(yi, { value: t }),
        r && t !== void 0 ? /* @__PURE__ */ n("span", { className: "mds-hero-unit", children: r }) : null
      ] }, x ? "hidden" : "shown"),
      x ? /* @__PURE__ */ n("span", { className: "mds-visually-hidden", children: G().hidden }) : null
    ] }),
    a || i ? (
      /* 1.7 ت2.3: ONE line — the diff, then « · », then the source link
          at the line's end (they used to be two stacked lines with the
          source under the sparkline). */
      /* @__PURE__ */ b("p", { className: "mds-hero-line", children: [
        a ? /* @__PURE__ */ n("span", { className: "mds-hero-diff", children: a }) : null,
        a && i ? /* @__PURE__ */ n("span", { className: "mds-hero-line-sep", "aria-hidden": "true", children: "·" }) : null,
        i ? /* @__PURE__ */ n(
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
    s ? /* @__PURE__ */ n(wi, { values: s }) : null
  ] });
}
const Co = [
  "default",
  "withCents",
  "missing",
  "longNumber",
  "noDiff",
  "withSparkline"
];
function Zo({
  leading: e,
  tone: t,
  label: r,
  caption: a,
  value: i,
  state: s,
  href: o,
  children: d,
  onPress: l,
  disabled: c = !1,
  className: p,
  id: u,
  style: h,
  ref: f,
  ...g
}) {
  const { isPressed: k, pressProps: x } = C({ onPress: () => l?.(), disabled: c }), w = l !== void 0 || o !== void 0, y = d != null, v = o ? "a" : w ? "button" : "div", M = [
    "mds-object-card",
    k ? "mds-object-card--pressed" : "",
    c ? "mds-object-card--disabled" : "",
    y ? "mds-object-card--with-action" : "",
    w ? "" : "mds-object-card--passive",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("div", { ref: f, id: u, style: h, className: ["mds-object-card-wrap", c ? "mds-object-card-wrap--disabled" : "", p].filter(Boolean).join(" "), ...g, children: [
    /* @__PURE__ */ b(
      v,
      {
        className: M,
        href: o,
        type: v === "button" ? "button" : void 0,
        disabled: v === "button" ? c : void 0,
        ...w ? x : {},
        children: [
          /* @__PURE__ */ b("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ n(Ve, { size: "lg", tone: t, value: typeof e == "string" ? e : r, children: typeof e == "string" ? void 0 : e }),
            s ? /* @__PURE__ */ n("span", { className: "mds-object-card-state", children: s }) : null
          ] }),
          /* @__PURE__ */ b("span", { className: "mds-object-card-body", children: [
            /* @__PURE__ */ n("span", { className: "mds-object-card-title", children: r }),
            a ? /* @__PURE__ */ n("span", { className: "mds-object-card-caption mds-type-caption", children: a }) : null,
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
const jo = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function Ni(e) {
  const t = e.indexOf(".");
  return t === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, t), cents: e.slice(t) };
}
function Ai({
  label: e,
  size: t = "lg",
  value: r,
  trailing: a,
  direction: i,
  debt: s,
  onDismiss: o,
  loading: d = !1,
  className: l,
  id: c,
  style: p,
  ref: u,
  ...h
}) {
  const { isPressed: f, pressProps: g } = C({ onPress: () => o?.() }), { hidden: k } = de(), x = k && r !== void 0 && r !== null && !d, { whole: w, cents: y } = Ni(x ? "—" : r ?? "—"), v = ["mds-metric", l].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("div", { ref: u, id: c, style: p, className: v, ...h, children: [
    /* @__PURE__ */ n("span", { className: "mds-metric-label mds-type-label", children: e }),
    /* @__PURE__ */ n("p", { className: "mds-metric-amount", children: d ? /* @__PURE__ */ n("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : x ? /* @__PURE__ */ b(ee, { children: [
      /* @__PURE__ */ b(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero mds-metric-value--hidden",
            t === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          "data-ds-check": "amount-hidden",
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ n("bdi", { dir: "ltr", children: /* @__PURE__ */ n("span", { className: "mds-metric-value-whole", children: G().hiddenGlyph }) }),
            a ? /* @__PURE__ */ n("span", { className: "mds-metric-unit", children: a }) : null
          ]
        }
      ),
      /* @__PURE__ */ n("span", { className: "mds-visually-hidden", children: G().hidden })
    ] }) : /* @__PURE__ */ b(ee, { children: [
      /* @__PURE__ */ n(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            t === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          children: /* @__PURE__ */ b("bdi", { dir: "ltr", children: [
            /* @__PURE__ */ n("span", { className: "mds-metric-value-whole", children: w }),
            y ? /* @__PURE__ */ n("span", { className: "mds-metric-value-cents", children: y }) : null
          ] })
        }
      ),
      a ? /* @__PURE__ */ n("span", { className: "mds-metric-unit", children: a }) : null
    ] }) }),
    i && !d ? /* @__PURE__ */ n("p", { className: "mds-metric-diff", children: i }) : null,
    s && !d ? /* @__PURE__ */ n(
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
const $o = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function Vo({ size: e, ...t }) {
  return /* @__PURE__ */ n(Ai, { ...t, size: "sm", className: ["mds-metric-small", t.className].filter(Boolean).join(" ") });
}
const Io = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function Fo({
  selected: e = !1,
  onPress: t,
  onLongPress: r,
  className: a,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const { isPressed: l, pressProps: c } = C({ onPress: t, onLongPress: r }), p = m(e ? "sr.askUnread" : "sr.ask"), u = ["mds-ask-button", l ? "mds-ask-button--pressed" : "", a].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "button",
    {
      ref: o,
      id: i,
      style: s,
      type: "button",
      className: u,
      "aria-label": p,
      ...d,
      ...c,
      children: [
        /* @__PURE__ */ n(nn, { size: 28 }),
        e ? /* @__PURE__ */ n("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const Do = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "longPressRecording"
];
function Lo({
  value: e = 0,
  label: t,
  onPress: r,
  className: a,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const { isPressed: l, pressProps: c } = C({ onPress: r }), p = pt(e, ht.unread), u = t ?? (e > 0 ? m("sr.notificationsCount", { counted: p }) : m("sr.notifications")), h = [
    "mds-notifications-button",
    l ? "mds-notifications-button--pressed" : "",
    e > 0 ? "mds-notifications-button--unread" : "",
    a
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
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
        /* @__PURE__ */ n(cn, {}),
        e > 0 ? /* @__PURE__ */ n("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const Eo = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
];
function Ro({
  label: e,
  caption: t,
  locked: r = !1,
  onPress: a,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const { isPressed: c, pressProps: p } = C({ onPress: a }), u = [
    "mds-project-switcher",
    c ? "mds-project-switcher--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "button",
    {
      ref: d,
      id: s,
      style: o,
      type: "button",
      className: u,
      ...l,
      ...p,
      children: [
        /* @__PURE__ */ n(Ve, { size: "sm", variant: "canvas", value: e }),
        /* @__PURE__ */ b("span", { className: "mds-project-switcher-text", children: [
          /* @__PURE__ */ n("span", { className: "mds-project-switcher-name mds-type-body-strong", children: e }),
          t ? /* @__PURE__ */ n("span", { className: "mds-project-switcher-role", children: t }) : null
        ] }),
        r ? null : /* @__PURE__ */ n(We, { className: "mds-project-switcher-caret" })
      ]
    }
  );
}
const Oo = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret"
];
function zo({
  leading: e,
  trailing: t,
  caption: r = !1,
  label: a,
  className: i,
  id: s,
  style: o,
  ref: d,
  children: l,
  ...c
}) {
  const p = [
    "mds-context-bar",
    r ? "mds-context-bar--scrolled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: p,
      role: "banner",
      "aria-label": a,
      ...c,
      children: [
        /* @__PURE__ */ n("div", { className: "mds-context-bar-start", children: e ?? l }),
        /* @__PURE__ */ n("div", { className: "mds-context-bar-end", children: t })
      ]
    }
  );
}
const _o = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled"
];
function Yo({
  label: e,
  selected: t = !1,
  leading: r,
  onPress: a,
  className: i,
  ref: s,
  ...o
}) {
  const { isPressed: d, pressProps: l } = C({ onPress: a }), c = [
    "mds-tab",
    t ? "mds-tab--active" : "",
    d ? "mds-tab--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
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
        r ? /* @__PURE__ */ n("span", { className: "mds-tab-icon", "aria-hidden": "true", children: r }) : null,
        /* @__PURE__ */ n("span", { className: "mds-tab-label", children: e })
      ]
    }
  );
}
function Go({
  children: e,
  value: t,
  onChange: r,
  className: a,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const l = Ft.toArray(e), c = l.some(
    (u) => u && typeof u == "object" && "props" in u && u.props.selected !== void 0
  ), p = t ?? 0;
  return /* @__PURE__ */ n(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-tab-bar", a].filter(Boolean).join(" "),
      role: "tablist",
      ...d,
      children: l.map((u, h) => {
        if (u && typeof u == "object" && "props" in u) {
          const f = u.props, g = c ? f.selected === !0 : h === p;
          return {
            ...u,
            props: { ...f, selected: g, onPress: () => {
              f.onPress?.(), r?.(h);
            } }
          };
        }
        return u;
      })
    }
  );
}
const qo = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function Uo({
  label: e,
  leading: t,
  caption: r = !1,
  trailing: a,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...l
}) {
  const c = [
    "mds-page-header",
    r && t ? "mds-page-header--collapsed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b("header", { ref: d, id: s, style: o, className: c, ...l, children: [
    t,
    /* @__PURE__ */ n("h1", { className: "mds-page-header-title", children: e }),
    a ? /* @__PURE__ */ n("div", { className: "mds-page-header-end", children: a }) : null
  ] });
}
const Wo = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], Pi = {
  draft: m("saveState.draft"),
  sending: m("saveState.sending"),
  saved: m("saveState.saved"),
  failed: m("saveState.failed")
};
function Ko({
  saveState: e,
  className: t,
  id: r,
  style: a,
  ref: i,
  ...s
}) {
  const o = gt(e === "sending"), d = [
    "mds-save-state",
    `mds-save-state--${e}`,
    e === "sending" && !o ? "mds-save-state--pending-delay" : "",
    t
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ b(
    "span",
    {
      ref: i,
      id: r,
      style: a,
      className: d,
      role: e === "failed" ? "alert" : void 0,
      "aria-busy": e === "sending" || void 0,
      ...s,
      children: [
        e === "draft" ? /* @__PURE__ */ n(In, { size: 14 }) : e === "saved" ? /* @__PURE__ */ n("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ n(kt, { size: 14 }) }) : e === "failed" ? /* @__PURE__ */ n(Ke, { size: 14 }) : null,
        /* @__PURE__ */ n("span", { className: "mds-save-state-text", children: Pi[e] }),
        e === "saved" ? /* @__PURE__ */ n("span", { className: "mds-visually-hidden", children: m("sr.saveSaved") }) : null,
        e === "failed" ? /* @__PURE__ */ n("span", { className: "mds-visually-hidden", children: m("sr.saveFailed") }) : null
      ]
    }
  );
}
const Qo = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function Xo({
  label: e,
  trailing: t,
  onDismiss: r,
  className: a,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const l = F(null), c = F(0), p = F(0), u = t ? 5e3 : 3e3;
  Y(() => (c.current = u, p.current = Date.now(), l.current = window.setTimeout(() => r?.(), u), () => {
    l.current && window.clearTimeout(l.current), l.current = null;
  }), [e, u]);
  const h = () => {
    l.current && (window.clearTimeout(l.current), l.current = null, c.current -= Date.now() - p.current);
  }, f = () => {
    l.current || (p.current = Date.now(), l.current = window.setTimeout(() => r?.(), Math.max(0, c.current)));
  };
  return /* @__PURE__ */ b(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-toast", a].filter(Boolean).join(" "),
      role: "status",
      onFocus: h,
      onBlur: f,
      ...d,
      children: [
        /* @__PURE__ */ n("span", { className: "mds-toast-text", children: e }),
        t ? /* @__PURE__ */ n("span", { className: "mds-toast-action", children: t }) : null
      ]
    }
  );
}
const Jo = ["default", "withAction", "focusedPaused"], Si = {
  offline: En,
  locked: On,
  info: _n
};
function ed({
  tone: e,
  label: t,
  trailing: r,
  className: a,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const l = Si[e];
  return /* @__PURE__ */ b(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-inline-banner", `mds-inline-banner--${e}`, a].filter(Boolean).join(" "),
      role: "status",
      ...d,
      children: [
        /* @__PURE__ */ n(l, {}),
        /* @__PURE__ */ n("span", { className: "mds-inline-banner-text", children: t }),
        r ? /* @__PURE__ */ n("span", { className: "mds-inline-banner-action", children: r }) : null
      ]
    }
  );
}
const td = ["offline", "locked", "info", "withAction"];
export {
  $e as ActionBar,
  Fs as ActionBarStates,
  Wr as AmountField,
  Hs as AmountFieldStates,
  Ms as AmountKeypad,
  Ts as AmountKeypadStates,
  qt as AmountVisibilityProvider,
  Or as AmountVisibilityToggle,
  xs as AmountVisibilityToggleStates,
  pn as AmountsHiddenIcon,
  un as AmountsShownIcon,
  Xi as AppointmentIcon,
  Fo as AskButton,
  Do as AskButtonStates,
  nn as AskSymbolIcon,
  bn as BackIcon,
  ur as BackspaceIcon,
  me as Button,
  Is as ButtonStates,
  xt as CalendarIcon,
  vr as CameraIcon,
  ls as ChartIcon,
  vs as Checkbox,
  ys as CheckboxStates,
  ve as ClearIcon,
  kr as ClockIcon,
  vn as CloseIcon,
  Xe as ConfirmSheet,
  ro as ConfirmSheetStates,
  zo as ContextBar,
  _o as ContextBarStates,
  Xn as DangerIcon,
  ko as DataTable,
  xo as DataTableStates,
  Rs as DatePicker,
  Os as DatePickerStates,
  zs as DateQuickChips,
  _s as DateQuickChipsStates,
  Ui as DebtIcon,
  zi as DeltaDownIcon,
  Oi as DeltaUpIcon,
  vo as Disclosure,
  yo as DisclosureStates,
  In as DraftIcon,
  qs as DurationPicker,
  Us as DurationPickerStates,
  Va as EmptyState,
  Ws as EmptyStateStates,
  Un as EntityApprovedIcon,
  Ve as EntityMark,
  Ks as EntityMarkStates,
  Kn as EntityPendingIcon,
  We as ExpandIcon,
  Sn as FieldErrorIcon,
  us as FileIcon,
  wo as FilterChips,
  No as FilterChipsStates,
  Ue as ForwardIcon,
  Yi as FundBankIcon,
  _i as FundCashIcon,
  to as FundPicker,
  no as FundPickerStates,
  Gi as FundWalletIcon,
  To as HeroSurface,
  Co as HeroSurfaceStates,
  X as IconButton,
  $s as IconButtonStates,
  _n as InfoIcon,
  ed as InlineBanner,
  td as InlineBannerStates,
  Ki as JobFailedIcon,
  bo as KeyValueList,
  go as KeyValueListStates,
  Ut as LONG_PRESS_MS,
  $i as LayersProvider,
  hs as LinkIcon,
  On as LockedIcon,
  ss as MapPinIcon,
  Ai as Metric,
  Vo as MetricSmall,
  Io as MetricSmallStates,
  $o as MetricStates,
  wr as MicIcon,
  fr as MinusIcon,
  ye as Money,
  ks as MoneyStates,
  ia as MonthGrid,
  Vs as MonthGridStates,
  St as MonthSheet,
  Gn as MoreIcon,
  ns as MovementInIcon,
  rs as MovementOutIcon,
  Cs as MovementTypeControl,
  Zs as MovementTypeControlStates,
  Ei as NavDeliveryIcon,
  Di as NavFinanceIcon,
  Ri as NavMarketIcon,
  Li as NavOrdersIcon,
  Fi as NavTodayIcon,
  ps as NoteIcon,
  Lo as NotificationsButton,
  Eo as NotificationsButtonStates,
  cn as NotificationsIcon,
  Zo as ObjectCard,
  jo as ObjectCardStates,
  Ht as ObjectRow,
  Qs as ObjectRowStates,
  En as OfflineIcon,
  Qi as OrderIcon,
  Uo as PageHeader,
  Wo as PageHeaderStates,
  Js as PartyPicker,
  eo as PartyPickerStates,
  bs as PauseIcon,
  ha as PeriodSwitcher,
  Es as PeriodSwitcherStates,
  as as PhoneIcon,
  io as PhotoUploader,
  so as PhotoUploaderStates,
  Se as PlusIcon,
  po as PriceTierBuilder,
  fo as PriceTierBuilderStates,
  Ji as PriceTierIcon,
  Ro as ProjectSwitcher,
  Oo as ProjectSwitcherStates,
  Jr as QuantityStepper,
  js as QuantityStepperStates,
  Wi as QuoteIcon,
  gs as RTL_FLIP_ICONS,
  ws as Radio,
  Ns as RadioStates,
  ts as ReportIcon,
  Dn as RetryIcon,
  es as ReviewIcon,
  Ko as SaveState,
  Qo as SaveStateStates,
  zr as SearchField,
  Ss as SearchFieldStates,
  Nn as SearchIcon,
  So as Section,
  Bo as SectionStates,
  At as SegmentedControl,
  Ds as SegmentedControlStates,
  he as SelectedIcon,
  os as SendIcon,
  re as Sheet,
  Ls as SheetStates,
  se as Skeleton,
  Xs as SkeletonStates,
  co as SlideToConfirm,
  mo as SlideToConfirmStates,
  fs as SlidersIcon,
  Ka as StatusBadge,
  ao as StatusBadgeStates,
  Ar as StopIcon,
  Mt as Surface,
  uo as SurfaceStates,
  Go as TabBar,
  qo as TabBarStates,
  Yo as TabBarTab,
  ds as TableIcon,
  Yr as TextArea,
  Bs as TextAreaStates,
  mt as TextField,
  ho as TextFieldStates,
  Ho as Tile,
  Mo as TileStates,
  Ys as TimePicker,
  Gs as TimePickerStates,
  Xo as Toast,
  Jo as ToastStates,
  As as Toggle,
  Ps as ToggleStates,
  kt as ToneDoneIcon,
  $n as ToneInfoIcon,
  Ke as ToneProblemIcon,
  Cn as ToneWaitingIcon,
  qi as TransferIcon,
  Sr as TrashIcon,
  oo as VoiceInput,
  lo as VoiceInputStates,
  Ao as Well,
  Po as WellStates,
  is as WhatsappIcon,
  cs as ZoomInIcon,
  ms as ZoomOutIcon,
  Dt as ar,
  ra as currentPeriod,
  Q as dateKey,
  Qe as daysInMonth,
  _ as epochDays,
  R as formatDateParts,
  Ye as formatDuration,
  ge as formatMoney,
  wt as formatPeriod,
  Zi as formatTime12,
  Bt as formatTimeValue,
  ce as fromEpochDays,
  G as getMoneyTexts,
  xe as getToken,
  aa as isSamePeriod,
  na as monthEndOf,
  yt as monthStartOf,
  Ur as normalizeAmount,
  je as normalizePeriod,
  Ci as overriddenText,
  Mi as overrideTexts,
  te as parseDateParts,
  Be as periodEnd,
  pt as pluralAr,
  ht as pluralNouns,
  Ti as resetTextOverrides,
  we as startOfToday,
  nt as stepPeriod,
  m as t,
  oe as tokens,
  de as useAmountVisibility,
  ji as useCountUp,
  Ii as useOpenSheetCount,
  gt as usePendingDelay,
  C as usePress,
  Vi as useSheetLayer,
  Qt as useVisualViewport,
  vt as weekStartOf
};
