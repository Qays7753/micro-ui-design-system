import { jsx as n, jsxs as g, Fragment as K } from "react/jsx-runtime";
import { useMemo as ce, useContext as Ie, createContext as rt, useState as A, useRef as V, useCallback as Y, useEffect as R, useReducer as Mt, useId as Fe, useLayoutEffect as je, Children as Ct } from "react";
const ee = {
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
function he(e) {
  let t = ee;
  for (const a of e.split("."))
    t = t[a];
  return t;
}
const Tt = {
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
  // ---------------------------------------------------------------------------
};
let we = {};
function ui(e) {
  we = { ...e };
}
function hi() {
  we = {};
}
function pi(e) {
  return we[e];
}
function m(e, t) {
  let a = we[e] ?? Tt[e].text;
  if (t)
    for (const [r, i] of Object.entries(t))
      a = a.replaceAll(`{${r}}`, String(i));
  return a;
}
const it = {
  movements: { zero: "لا حركات", one: "حركة واحدة", two: "حركتين", few: "حركات", many: "حركة" },
  orders: { zero: "لا طلبات", one: "طلب واحد", two: "طلتان", few: "طلبات", many: "طلب" },
  quotes: { zero: "لا عروض", one: "عرض واحد", two: "عرضان", few: "عروض", many: "عرض" },
  results: { zero: "لا نتائج", one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" },
  unread: { zero: "لا شيء غير مقروء", one: "غير مقروء واحد", two: "غير مقروءان", few: "غير مقروءة", many: "غير مقروءة" },
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: "لا عناصر", one: "عنصر واحد", two: "عنصران", few: "عناصر", many: "عنصر" }
};
function z() {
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
const Zt = new Intl.PluralRules("ar");
function st(e, t) {
  switch (Zt.select(e)) {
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
const jt = "ص", $t = "م";
function qe(e) {
  return `${e < 10 ? "0" : ""}${e}`;
}
function Vt(e) {
  return e instanceof Date ? { h: e.getHours(), m: e.getMinutes() } : e;
}
function fi(e) {
  const { h: t, m: a } = Vt(e), r = t < 12 ? jt : $t, i = t % 12 === 0 ? 12 : t % 12;
  return `${qe(i)}:${qe(a)} ${r}`;
}
const Se = "−", It = "+", me = 3;
function Ft(e) {
  const t = String(e).trim(), a = t.startsWith("-"), r = a ? t.slice(1) : t, [i = "0", s = ""] = r.split("."), o = i.replace(/[^0-9]/g, "") || "0", d = (s + "000").slice(0, me), c = BigInt(o) * 10n ** BigInt(me) + BigInt(d || "0");
  return { negative: a, fils: c };
}
function Dt(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function Lt(e) {
  const t = 10n ** BigInt(me), a = e / t, r = e % t;
  return {
    int: Dt(a.toString()),
    frac: r === 0n ? "" : `.${r.toString().padStart(me, "0")}`
  };
}
function He(e, t) {
  const a = 10n ** BigInt(me), r = e / a, i = e % a;
  let s = `${r.toString()} ${t.dinar}`;
  return i !== 0n && (s += ` ${t.and}${i.toString()} ${t.fils}`), s;
}
function be(e, t) {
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
    const f = t.debt === "forYou" ? a.forYou : t.debt === "againstYou" ? a.againstYou : "", p = f ? `${f} ${a.hiddenGlyph} ${a.unit}` : `${a.hiddenGlyph} ${a.unit}`;
    return {
      missing: !1,
      hidden: !0,
      debt: t.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: a.unit,
      debtWord: f,
      display: p,
      aria: a.hidden
    };
  }
  const { negative: i, fils: s } = Ft(e), o = Lt(s), d = t.debt === "forYou" ? a.forYou : t.debt === "againstYou" ? a.againstYou : "", c = d ? "" : t.flow === "in" ? It : t.flow === "out" ? Se : t.flow === "transfer" ? "" : i ? Se : "", l = `${c}${o.int}${o.frac}`, h = d ? `${d} ${l} ${a.unit}` : `${l} ${a.unit}`;
  let u;
  return d ? u = `${d} ${He(s, a)}` : c === Se ? u = `${a.minus} ${He(s, a)}` : u = He(s, a), {
    missing: !1,
    hidden: !1,
    debt: t.debt ?? null,
    sign: c,
    int: o.int,
    frac: o.frac,
    unit: a.unit,
    debtWord: d,
    display: h,
    aria: u
  };
}
const ot = rt({ hidden: !1 });
function gi({ children: e, hidden: t = !1 }) {
  const a = ce(() => ({ hidden: t }), [t]);
  return /* @__PURE__ */ n(ot.Provider, { value: a, children: e });
}
function te() {
  const { hidden: e } = Ie(ot);
  return { hidden: e, visible: !e };
}
const Et = 500, Ot = he("motion.press-cancel-px");
function H(e = {}) {
  const { onPress: t, onLongPress: a, disabled: r } = e, [i, s] = A(!1), o = V(null), d = V(null), c = V(!1), l = Y(() => {
    d.current !== null && (clearTimeout(d.current), d.current = null);
  }, []), h = Y(() => {
    l(), o.current = null, c.current = !1, s(!1);
  }, [l]), u = Y(
    (b) => {
      if (!r && !(b.pointerType === "mouse" && b.button !== 0)) {
        if (typeof b.currentTarget.setPointerCapture == "function")
          try {
            b.currentTarget.setPointerCapture(b.pointerId);
          } catch {
          }
        o.current = { x: b.clientX, y: b.clientY }, c.current = !1, s(!0), a && (d.current = setTimeout(() => {
          c.current = !0, a();
        }, Et));
      }
    },
    [r, a]
  ), f = Y(
    (b) => {
      if (!i || o.current === null) return;
      const k = b.clientX - o.current.x, x = b.clientY - o.current.y;
      Math.hypot(k, x) > Ot && h();
    },
    [i, h]
  ), p = Y(
    (b) => {
      if (!i) return;
      const k = c.current;
      h(), !k && !r && t?.();
    },
    [i, r, t, h]
  );
  return {
    isPressed: i,
    pressProps: {
      onPointerDown: u,
      onPointerMove: f,
      onPointerUp: p,
      onPointerCancel: h
    }
  };
}
const Rt = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : dt(window.visualViewport);
function dt(e) {
  const t = e.height, a = e.offsetTop, r = Math.max(0, window.innerHeight - t - a);
  return { height: t, offsetTop: a, scale: e.scale, keyboardHeight: r };
}
function zt() {
  const [e, t] = A(Rt);
  return R(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => t(dt(a));
    return r(), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), e;
}
function lt(e) {
  const [t, a] = A(!1);
  return R(() => {
    if (!e) return;
    const r = window.setTimeout(() => a(!0), ee.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [e]), e && t;
}
function Yt(e) {
  return 1 - Math.pow(1 - e, 3);
}
function _t() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function bi(e, t, a) {
  const [r, i] = A(() => a ? e : t), s = V(0), o = _t();
  return R(() => {
    if (o || !a || e === t) {
      const u = requestAnimationFrame(() => i(t));
      return () => cancelAnimationFrame(u);
    }
    const c = performance.now(), l = ee.motion.count.ms, h = (u) => {
      const f = Math.min(1, (u - c) / l);
      i(e + (t - e) * Yt(f)), f < 1 && (s.current = requestAnimationFrame(h));
    };
    return s.current = requestAnimationFrame(h), () => cancelAnimationFrame(s.current);
  }, [a, e, t, o]), R(() => () => cancelAnimationFrame(s.current), []), a && !o && e !== t && r !== t ? r : t;
}
const De = rt({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function qt(e, t) {
  switch (t.type) {
    case "register":
      return e.includes(t.id) ? e : [...e, t.id];
    case "unregister":
      return e.includes(t.id) ? e.filter((a) => a !== t.id) : e;
    default:
      return e;
  }
}
function ki({ children: e }) {
  const [t, a] = Mt(qt, []), r = Y((o) => a({ type: "register", id: o }), []), i = Y((o) => a({ type: "unregister", id: o }), []), s = ce(
    () => ({ sheetIds: t, registerSheet: r, unregisterSheet: i }),
    [t, r, i]
  );
  return /* @__PURE__ */ n(De.Provider, { value: s, children: e });
}
function xi() {
  const { sheetIds: e, registerSheet: t, unregisterSheet: a } = Ie(De), r = Fe();
  je(() => (t(r), () => a(r)), [r, t, a]);
  const i = e.indexOf(r) + 1 || e.length + 1, s = Math.min(i, 2), o = i === e.length;
  return {
    level: s,
    overLimit: i > 2,
    sheetZ: s === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: s === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: o
  };
}
function vi() {
  const { sheetIds: e } = Ie(De);
  return e.length;
}
const Gt = /* @__PURE__ */ g("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ n("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ n("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ n("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ n("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ n("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ n("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ n("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ n("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function Ut({ size: e = 28, className: t, ...a }) {
  return /* @__PURE__ */ n(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", t].filter(Boolean).join(" "),
      ...a,
      children: Gt
    }
  );
}
const Wt = {
  regular: /* @__PURE__ */ n("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ n("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
};
function yi({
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
      children: Wt[t]
    }
  );
}
const Qt = {
  regular: /* @__PURE__ */ n("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ n("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
};
function wi({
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
      children: Qt[t]
    }
  );
}
const Kt = {
  regular: /* @__PURE__ */ n("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ n("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function Ni({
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
      children: Kt[t]
    }
  );
}
const Xt = {
  regular: /* @__PURE__ */ n("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ n("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function Ai({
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
      children: Xt[t]
    }
  );
}
const Jt = {
  regular: /* @__PURE__ */ n("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ n("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
};
function Pi({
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
      children: Jt[t]
    }
  );
}
const en = {
  regular: /* @__PURE__ */ n("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function tn({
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
      children: en[t]
    }
  );
}
const nn = {
  regular: /* @__PURE__ */ n("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function an({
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
      children: nn[t]
    }
  );
}
const rn = {
  regular: /* @__PURE__ */ n("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function sn({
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
      children: rn[t]
    }
  );
}
const on = {
  regular: /* @__PURE__ */ n("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function dn({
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
      children: on[t]
    }
  );
}
const ln = {
  bold: /* @__PURE__ */ n("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function Le({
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
      children: ln[t]
    }
  );
}
const cn = {
  bold: /* @__PURE__ */ n("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" })
};
function ct({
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
      children: cn[t]
    }
  );
}
const mn = {
  regular: /* @__PURE__ */ n("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function un({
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
      children: mn[t]
    }
  );
}
const hn = {
  bold: /* @__PURE__ */ n("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function oe({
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
      children: hn[t]
    }
  );
}
const pn = {
  regular: /* @__PURE__ */ n("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function fn({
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
      children: pn[t]
    }
  );
}
const gn = {
  fill: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function pe({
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
      children: gn[t]
    }
  );
}
const bn = {
  bold: /* @__PURE__ */ n("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function kn({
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
      children: bn[t]
    }
  );
}
const xn = {
  bold: /* @__PURE__ */ n("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function Si({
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
      children: xn[t]
    }
  );
}
const vn = {
  bold: /* @__PURE__ */ n("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function Hi({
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
      children: vn[t]
    }
  );
}
const yn = {
  bold: /* @__PURE__ */ n("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function mt({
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
      children: yn[t]
    }
  );
}
const wn = {
  bold: /* @__PURE__ */ n("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function Nn({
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
      children: wn[t]
    }
  );
}
const An = {
  bold: /* @__PURE__ */ n("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Ee({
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
      children: An[t]
    }
  );
}
const Pn = {
  bold: /* @__PURE__ */ n("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function Sn({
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
      children: Pn[t]
    }
  );
}
const Hn = {
  bold: /* @__PURE__ */ n("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function Bn({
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
      children: Hn[t]
    }
  );
}
const Mn = {
  regular: /* @__PURE__ */ n("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function Cn({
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
      children: Mn[t]
    }
  );
}
const Tn = {
  regular: /* @__PURE__ */ n("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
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
      children: Tn[t]
    }
  );
}
const jn = {
  regular: /* @__PURE__ */ n("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function $n({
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
const Vn = {
  regular: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function In({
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
      children: Vn[t]
    }
  );
}
const Fn = {
  regular: /* @__PURE__ */ n("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function Dn({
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
      children: Fn[t]
    }
  );
}
const Ln = {
  fill: /* @__PURE__ */ n("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function En({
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
      children: Ln[t]
    }
  );
}
const On = {
  fill: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function Rn({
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
      children: On[t]
    }
  );
}
const zn = {
  regular: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function Yn({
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
      children: zn[t]
    }
  );
}
const _n = {
  regular: /* @__PURE__ */ n("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function Bi({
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
      children: _n[t]
    }
  );
}
const qn = {
  regular: /* @__PURE__ */ n("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function Mi({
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
      children: qn[t]
    }
  );
}
const Gn = {
  regular: /* @__PURE__ */ n("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function Ci({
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
      children: Gn[t]
    }
  );
}
const Un = {
  regular: /* @__PURE__ */ n("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function Ti({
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
      children: Un[t]
    }
  );
}
const Wn = {
  regular: /* @__PURE__ */ n("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function Zi({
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
      children: Wn[t]
    }
  );
}
const Qn = {
  regular: /* @__PURE__ */ n("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function ji({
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
const Kn = {
  regular: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function $i({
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
      children: Kn[t]
    }
  );
}
const Xn = {
  regular: /* @__PURE__ */ n("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function Vi({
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
      children: Xn[t]
    }
  );
}
const Jn = {
  regular: /* @__PURE__ */ n("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Ii({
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
      children: Jn[t]
    }
  );
}
const ea = {
  regular: /* @__PURE__ */ n("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function Fi({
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
      children: ea[t]
    }
  );
}
const ta = {
  regular: /* @__PURE__ */ n("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function Di({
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
      children: ta[t]
    }
  );
}
const na = {
  regular: /* @__PURE__ */ n("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" })
};
function Li({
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
      children: na[t]
    }
  );
}
const aa = {
  regular: /* @__PURE__ */ n("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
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
  regular: /* @__PURE__ */ n("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" })
};
function ut({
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
      children: ia[t]
    }
  );
}
const sa = {
  regular: /* @__PURE__ */ n("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function oa({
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
      children: sa[t]
    }
  );
}
const da = {
  regular: /* @__PURE__ */ n("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function ht({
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
      children: da[t]
    }
  );
}
const la = {
  regular: /* @__PURE__ */ n("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function ca({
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
      children: la[t]
    }
  );
}
const ma = {
  regular: /* @__PURE__ */ n("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function ua({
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
const ha = {
  regular: /* @__PURE__ */ n("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function pa({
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
const fa = {
  regular: /* @__PURE__ */ n("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function ga({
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
  regular: /* @__PURE__ */ n("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function Ei({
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
const ka = {
  regular: /* @__PURE__ */ n("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function Oi({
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
      children: ka[t]
    }
  );
}
const xa = {
  regular: /* @__PURE__ */ n("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function Ri({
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
      children: xa[t]
    }
  );
}
const va = {
  regular: /* @__PURE__ */ n("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function zi({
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
const ya = {
  regular: /* @__PURE__ */ n("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function Yi({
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
      children: ya[t]
    }
  );
}
const wa = {
  regular: /* @__PURE__ */ n("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function _i({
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
const Na = {
  regular: /* @__PURE__ */ n("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
};
function qi({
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
      children: Na[t]
    }
  );
}
const Aa = {
  regular: /* @__PURE__ */ n("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function Gi({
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
      children: Aa[t]
    }
  );
}
const Pa = {
  regular: /* @__PURE__ */ n("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
};
function Ui({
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
      children: Pa[t]
    }
  );
}
const Sa = {
  regular: /* @__PURE__ */ n("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Wi({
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
const Ha = {
  regular: /* @__PURE__ */ n("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Qi({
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
      children: Ha[t]
    }
  );
}
const Ba = {
  regular: /* @__PURE__ */ n("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function Ki({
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
  regular: /* @__PURE__ */ n("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function Xi({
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
      children: Ma[t]
    }
  );
}
const Ca = {
  regular: /* @__PURE__ */ n("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function Ji({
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
const Ta = {
  regular: /* @__PURE__ */ n("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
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
      children: Ta[t]
    }
  );
}
const Za = {
  bold: /* @__PURE__ */ n("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function ts({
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
      children: Za[t]
    }
  );
}
const ns = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send"];
function Oe({
  value: e,
  flow: t,
  debt: a,
  size: r = "md",
  state: i = "idle",
  disabled: s = !1,
  className: o,
  id: d,
  style: c,
  ref: l,
  ...h
}) {
  const { hidden: u } = te(), f = u && e !== null && e !== void 0, p = be(e, { flow: t, debt: a, hidden: f, texts: z() }), b = ["mds-money", `mds-money--${r}`, r === "lg" ? "mds-number-lg" : "", s ? "mds-money--disabled" : "", o].filter(Boolean).join(" ");
  return i === "loading" ? /* @__PURE__ */ n("span", { ref: l, id: d, style: c, className: b, "aria-busy": "true", ...h, children: /* @__PURE__ */ n("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) }) : /* @__PURE__ */ g("span", { ref: l, id: d, style: c, className: b, ...h, children: [
    /* @__PURE__ */ g("span", { className: "mds-money-visual", "aria-hidden": "true", children: [
      p.debtWord ? /* @__PURE__ */ n("span", { className: "mds-money-debt", children: p.debtWord }) : null,
      p.missing ? /* @__PURE__ */ n("span", { className: "mds-money-missing", children: z().missingGlyph }) : /* @__PURE__ */ g(K, { children: [
        /* @__PURE__ */ n("bdi", { className: "mds-money-value", dir: "ltr", children: p.hidden ? z().hiddenGlyph : /* @__PURE__ */ g(K, { children: [
          /* @__PURE__ */ g("span", { className: "mds-money-integer", children: [
            p.sign,
            p.int
          ] }),
          p.frac ? /* @__PURE__ */ n("span", { className: "mds-money-fraction", children: p.frac }) : null
        ] }) }),
        /* @__PURE__ */ n("span", { className: "mds-money-unit", children: p.unit })
      ] })
    ] }, f ? "hidden" : "shown"),
    /* @__PURE__ */ n("span", { className: "mds-visually-hidden", children: p.aria })
  ] });
}
const as = [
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
function ja({
  onChange: e,
  disabled: t = !1,
  density: a = "regular",
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const { hidden: c, visible: l } = te(), h = c ? sn : an, u = m(c ? "button.showAmounts" : "button.hideAmounts"), f = [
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
      className: f,
      "aria-label": u,
      disabled: t,
      onClick: () => e?.(!l),
      children: /* @__PURE__ */ n(h, { size: 24 })
    }
  );
}
const rs = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function is({
  label: e,
  caption: t,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: c,
  ref: l,
  "aria-label": h,
  ...u
}) {
  const f = [
    // .mds-control-row (base.css): the shared row-plain anatomy; the box
    // aligns to the FIRST text line, so the alignment overrides to start.
    "mds-control-row",
    "mds-checkbox",
    a ? "mds-checkbox--selected" : "",
    i ? "mds-checkbox--disabled" : "",
    s === "error" ? "mds-checkbox--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("label", { ref: l, id: d, style: c, className: f, ...u, children: [
    /* @__PURE__ */ n(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: i,
        onChange: (p) => r?.(p.target.checked),
        "aria-label": h,
        "aria-invalid": s === "error" || void 0
      }
    ),
    /* @__PURE__ */ n("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ n(oe, { size: 14 }) }),
    /* @__PURE__ */ g("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ n("span", { className: "mds-checkbox-label mds-type-body", children: e }),
      t ? /* @__PURE__ */ n("span", { className: "mds-checkbox-caption mds-type-caption", children: t }) : null
    ] }),
    s === "error" ? /* @__PURE__ */ n("span", { className: "mds-checkbox-error mds-type-caption", children: m("checkbox.tickThis") }) : null
  ] });
}
const ss = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function os({
  label: e,
  items: t,
  value: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: c,
  ref: l,
  ...h
}) {
  const u = Fe(), f = [
    "mds-radio",
    i ? "mds-radio--disabled" : "",
    s === "error" ? "mds-radio--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("div", { ref: l, id: d, style: c, className: f, ...h, children: [
    /* @__PURE__ */ n("span", { className: "mds-radio-label mds-type-label", children: e }),
    /* @__PURE__ */ n("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": e, children: t.map((p) => {
      const b = p.value === a;
      return /* @__PURE__ */ g("label", { className: "mds-control-row mds-radio-row", children: [
        /* @__PURE__ */ n(
          "input",
          {
            type: "radio",
            className: "mds-radio-input mds-sr-input",
            name: u,
            checked: b,
            disabled: i || p.disabled,
            onChange: () => r?.(p.value)
          }
        ),
        /* @__PURE__ */ n("span", { className: "mds-radio-circle", "aria-hidden": "true", children: /* @__PURE__ */ n("span", { className: "mds-radio-dot" }) }),
        /* @__PURE__ */ g("span", { className: "mds-radio-text mds-control-text", children: [
          /* @__PURE__ */ n("span", { className: "mds-radio-row-label mds-type-body", children: p.label }),
          p.caption ? /* @__PURE__ */ n("span", { className: "mds-radio-caption mds-type-caption", children: p.caption }) : null
        ] })
      ] }, p.value);
    }) }),
    s === "error" ? /* @__PURE__ */ n("span", { className: "mds-radio-error mds-type-caption", children: m("radio.choose").replace("{label}", e) }) : null
  ] });
}
const ds = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function ls({
  label: e,
  caption: t,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  className: s,
  id: o,
  style: d,
  ref: c,
  ...l
}) {
  const h = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    i ? "mds-toggle--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("label", { ref: c, id: o, style: d, className: h, ...l, children: [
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
    /* @__PURE__ */ g("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ n("span", { className: "mds-toggle-label mds-type-body", children: e }),
      t ? /* @__PURE__ */ n("span", { className: "mds-toggle-caption mds-type-caption", children: t }) : null
    ] }),
    /* @__PURE__ */ n("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ n("span", { className: "mds-toggle-track", children: /* @__PURE__ */ n("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ n(oe, { size: 14 }) }) }) })
  ] });
}
const cs = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function $a({
  label: e,
  placeholder: t,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  className: s,
  id: o,
  style: d,
  ref: c,
  ...l
}) {
  const h = a.length > 0, u = [
    "mds-search-field",
    i ? "mds-search-field--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("div", { ref: c, id: o, style: d, className: u, ...l, children: [
    /* @__PURE__ */ n(fn, { size: 20 }),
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
        onChange: (f) => r?.(f.target.value)
      }
    ),
    h ? /* @__PURE__ */ n(
      Va,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function Va({ onClear: e }) {
  const { isPressed: t, pressProps: a } = H({ onPress: e });
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      className: ["mds-search-field-clear", t ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": m("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ n(pe, { size: 20 })
    }
  );
}
const ms = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function Ia({
  label: e,
  caption: t,
  value: a = "",
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: o = !1,
  optional: d = !1,
  className: c,
  id: l,
  style: h,
  ref: u,
  ...f
}) {
  const p = Fe(), b = ce(() => `${p}-error`, [p]), k = [
    "mds-field",
    "mds-text-area",
    s === "error" ? "mds-text-area--error" : "",
    o ? "mds-text-area--disabled mds-field--disabled" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("div", { id: l, style: h, className: k, ...f, children: [
    /* @__PURE__ */ g("label", { className: "mds-text-area-label mds-type-label", htmlFor: l ?? p, children: [
      e,
      d ? /* @__PURE__ */ n("span", { className: "mds-text-area-optional mds-type-caption", children: m("field.optional") }) : null
    ] }),
    /* @__PURE__ */ n(
      "textarea",
      {
        ref: u,
        id: l ?? p,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: o,
        placeholder: i,
        "aria-multiline": "true",
        "aria-invalid": s === "error" || void 0,
        "aria-describedby": s === "error" ? b : void 0,
        enterKeyHint: "enter",
        onChange: (x) => r?.(x.target.value),
        onInput: (x) => {
          const v = x.currentTarget;
          v.style.height = "auto", v.style.height = `${v.scrollHeight}px`;
        }
      }
    ),
    s === "error" ? /* @__PURE__ */ g("span", { id: b, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ n(kn, { size: 16 }),
      /* @__PURE__ */ n("span", { children: t })
    ] }) : t ? /* @__PURE__ */ n("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ n("span", { children: t }) }) : null
  ] });
}
const us = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
], Ge = 1632, Fa = 1641, Da = 1643;
function La(e) {
  let t = "", a = !1;
  for (const i of e) {
    const s = i.codePointAt(0);
    if (s >= Ge && s <= Fa) {
      const o = String(s - Ge);
      t = r(t, o);
      continue;
    }
    if (i >= "0" && i <= "9") {
      t = r(t, i);
      continue;
    }
    if ((s === Da || i === "." || i === ",") && !a) {
      t === "" && (t = "0"), t += ".", a = !0;
      continue;
    }
  }
  return t;
  function r(i, s) {
    return i.includes(".") && i.length - i.indexOf(".") - 1 >= 3 || i === "0" && s === "0" ? i : i === "0" ? s : i + s;
  }
}
function hs({
  label: e,
  caption: t,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  draft: o = !1,
  className: d,
  id: c,
  style: l,
  ref: h,
  useSystemKeyboard: u = !0,
  ...f
}) {
  const [p, b] = A(!1), k = [
    "mds-amount-field",
    i ? "mds-amount-field--disabled" : "",
    s === "error" ? "mds-amount-field--error" : "",
    o ? "mds-amount-field--draft" : "",
    d
  ].filter(Boolean).join(" "), x = p || a === "" ? a : be(a, { texts: z() }).int + (a.includes(".") ? be(a, { texts: z() }).frac : "");
  return /* @__PURE__ */ g("div", { id: c, style: l, className: k, ...f, children: [
    /* @__PURE__ */ n("span", { className: "mds-amount-field-label mds-type-label", children: e }),
    /* @__PURE__ */ g("div", { className: "mds-amount-field-box", children: [
      /* @__PURE__ */ n(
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
          inputMode: u ? "decimal" : "none",
          enterKeyHint: "next",
          value: x,
          disabled: i,
          "aria-label": e,
          "aria-invalid": s === "error" || void 0,
          onFocus: () => b(!0),
          onBlur: () => b(!1),
          "data-long": x.length > 13 ? "true" : void 0,
          onChange: (v) => r?.(La(v.target.value))
        }
      ),
      /* @__PURE__ */ n("span", { className: "mds-amount-field-unit", children: z().unit })
    ] }),
    s === "error" && t ? /* @__PURE__ */ n("span", { className: "mds-amount-field-help", children: t }) : t ? /* @__PURE__ */ n("span", { className: "mds-amount-field-help", children: t }) : null
  ] });
}
const ps = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], q = {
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
function G({ value: e, label: t, style: a, disabled: r, onPress: i }) {
  const { isPressed: s, pressProps: o } = H({ onPress: i, disabled: r }), d = [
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
function Ea({ style: e, disabled: t, onPress: a, onLongPress: r }) {
  const { isPressed: i, pressProps: s } = H({ onPress: a, onLongPress: r, disabled: t }), o = [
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
      children: /* @__PURE__ */ n(ra, { size: 24 })
    }
  );
}
function fs({
  value: e = "",
  onChange: t,
  onLongPress: a,
  disabled: r = !1,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...c
}) {
  const l = e.includes("."), h = l ? (e.split(".")[1] ?? "").length : 0, u = l && h >= 3, f = ["mds-keypad", r ? "mds-keypad--disabled" : "", i].filter(Boolean).join(" "), p = (b) => r || b === "." && l || b !== "." && u;
  return /* @__PURE__ */ g(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: f,
      dir: "ltr",
      role: "group",
      "aria-label": m("keypad.srGroup"),
      "data-value": e,
      ...c,
      children: [
        /* @__PURE__ */ n(G, { value: "1", label: q[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: p("1"), onPress: () => t?.("1") }),
        /* @__PURE__ */ n(G, { value: "2", label: q[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: p("2"), onPress: () => t?.("2") }),
        /* @__PURE__ */ n(G, { value: "3", label: q[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: p("3"), onPress: () => t?.("3") }),
        /* @__PURE__ */ n(
          Ea,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => t?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ n(G, { value: "4", label: q[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: p("4"), onPress: () => t?.("4") }),
        /* @__PURE__ */ n(G, { value: "5", label: q[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: p("5"), onPress: () => t?.("5") }),
        /* @__PURE__ */ n(G, { value: "6", label: q[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: p("6"), onPress: () => t?.("6") }),
        /* @__PURE__ */ n(G, { value: "7", label: q[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: p("7"), onPress: () => t?.("7") }),
        /* @__PURE__ */ n(G, { value: "8", label: q[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: p("8"), onPress: () => t?.("8") }),
        /* @__PURE__ */ n(G, { value: "9", label: q[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: p("9"), onPress: () => t?.("9") }),
        /* @__PURE__ */ n(G, { value: ".", label: q["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: p("."), onPress: () => t?.(".") }),
        /* @__PURE__ */ n(G, { value: "0", label: q[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: p("0"), onPress: () => t?.("0") }),
        /* @__PURE__ */ n(G, { value: "000", label: q["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: p("000"), onPress: () => t?.("000") })
      ]
    }
  );
}
const gs = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], re = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function bs({
  value: e,
  onChange: t,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...c
}) {
  const l = [
    "mds-movement-type",
    r === "error" ? "mds-movement-type--error" : "",
    i
  ].filter(Boolean).join(" "), h = (u, f) => {
    const p = u === void 0 ? -1 : re.findIndex((b) => b.value === u);
    return re[(p + f + re.length) % re.length] ?? re[0];
  };
  return /* @__PURE__ */ g(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: l,
      role: "radiogroup",
      "aria-label": m("movementType.srGroup"),
      "data-value": e ?? "",
      ...c,
      children: [
        /* @__PURE__ */ n("div", { className: "mds-segmented", children: re.map((u) => /* @__PURE__ */ n(
          Oa,
          {
            segment: u,
            selected: u.value === e,
            disabled: a,
            onChange: t,
            walk: h
          },
          u.value
        )) }),
        r === "error" ? /* @__PURE__ */ n("span", { className: "mds-movement-type-error mds-type-caption", children: m("movementType.choose") }) : null
      ]
    }
  );
}
function Oa({
  segment: e,
  selected: t,
  disabled: a,
  onChange: r,
  walk: i
}) {
  const { isPressed: s, pressProps: o } = H({ onPress: () => r?.(e.value), disabled: a }), d = [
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
      onKeyDown: (c) => {
        const l = c.key === "ArrowLeft" || c.key === "ArrowDown" ? 1 : c.key === "ArrowRight" || c.key === "ArrowUp" ? -1 : 0;
        if (l === 0) return;
        c.preventDefault();
        const h = i(e.value, l);
        r?.(h.value);
        const u = c.currentTarget.parentElement;
        (u ? Array.from(u.querySelectorAll('[role="radio"]')) : [])[re.findIndex((p) => p.value === h.value)]?.focus();
      },
      ...o,
      children: /* @__PURE__ */ n("span", { className: "mds-segmented-segment-label", children: m(e.word) })
    }
  );
}
const ks = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
], Ra = he("motion.response-max-ms");
function za({
  label: e,
  value: t,
  onChange: a,
  min: r = 0,
  max: i,
  step: s = 1,
  disabled: o = !1,
  className: d,
  id: c,
  style: l,
  ref: h,
  ...u
}) {
  const f = t ?? r, p = o || f <= r, b = o || i !== void 0 && f >= i, [k, x] = A(null), v = k ?? String(f), y = V(null), w = V(() => {
  }), C = V(t), M = Y(() => {
    y.current !== null && (clearInterval(y.current), y.current = null);
  }, []), P = Y(
    (j) => {
      x(null);
      const B = (C.current ?? r) + j * s;
      B < r || i !== void 0 && B > i || a?.(B);
    },
    [r, i, s, a]
  );
  R(() => {
    w.current = P, C.current = t;
  });
  const I = Y((j) => {
    M(), w.current(j), y.current = setInterval(() => w.current(j), Ra);
  }, [M]);
  R(() => M, [M]);
  const T = ["mds-quantity-stepper", o ? "mds-quantity-stepper--disabled" : "", d].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "div",
    {
      ref: h,
      id: c,
      style: l,
      className: T,
      dir: "ltr",
      role: "group",
      "aria-label": e,
      "data-value": f,
      ...u,
      children: [
        /* @__PURE__ */ n(
          Ue,
          {
            icon: /* @__PURE__ */ n(oa, { size: 20 }),
            name: m("quantity.decrease"),
            disabled: p,
            step: () => P(-1),
            startRepeat: () => I(-1),
            stopRepeat: M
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
            onFocus: () => x(String(f)),
            onChange: (j) => {
              const B = j.currentTarget.value;
              x(B);
              const N = Number.parseInt(B, 10);
              Number.isFinite(N) && N >= r && (i === void 0 || N <= i) && a?.(N);
            },
            onBlur: () => {
              const j = Number.parseInt(k ?? "", 10), B = Number.isFinite(j) ? Math.min(Math.max(j, r), i ?? Number.MAX_SAFE_INTEGER) : f, N = Math.round(B / s) * s, $ = Math.min(Math.max(N, r), i ?? Number.MAX_SAFE_INTEGER);
              $ !== f && a?.($), x(null);
            }
          }
        ),
        /* @__PURE__ */ n(
          Ue,
          {
            icon: /* @__PURE__ */ n(ut, { size: 20 }),
            name: m("quantity.increase"),
            disabled: b,
            step: () => P(1),
            startRepeat: () => I(1),
            stopRepeat: M
          }
        )
      ]
    }
  );
}
function Ue({
  icon: e,
  name: t,
  disabled: a,
  step: r,
  startRepeat: i,
  stopRepeat: s
}) {
  const { isPressed: o, pressProps: d } = H({
    onPress: r,
    onLongPress: i,
    disabled: a
  }), c = [
    "mds-quantity-stepper-button",
    o ? "mds-quantity-stepper-button--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      className: c,
      "aria-label": t,
      "aria-disabled": a || void 0,
      disabled: a,
      onKeyDown: (l) => {
        (l.key === " " || l.key === "Enter") && !l.repeat && (l.preventDefault(), i());
      },
      onKeyUp: (l) => {
        (l.key === " " || l.key === "Enter") && s();
      },
      ...d,
      onPointerUp: (l) => {
        s(), d.onPointerUp(l);
      },
      onPointerCancel: (l) => {
        s(), d.onPointerCancel(l);
      },
      children: e
    }
  );
}
const xs = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], Ya = {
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
function X(e) {
  if (!e) return;
  const t = e.split("/");
  if (t.length !== 3) return;
  const a = Number.parseInt(t[0], 10), r = Number.parseInt(t[1], 10), i = Number.parseInt(t[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)) && !(r < 1 || r > 12 || a < 1 || a > Re(i, r)))
    return { year: i, month: r, day: a };
}
function Re(e, t) {
  return new Date(Date.UTC(e, t, 0)).getUTCDate();
}
function E(e) {
  return `${ue(e.day)}/${ue(e.month)}/${e.year}`;
}
function O(e) {
  return Math.floor(Date.UTC(e.year, e.month - 1, e.day) / 864e5);
}
function ie(e) {
  const t = new Date(e * 864e5);
  return { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() };
}
function U(e) {
  const t = X(e);
  return t ? t.year * 1e4 + t.month * 100 + t.day : Number.NaN;
}
function ue(e) {
  return e < 10 ? `0${e}` : String(e);
}
function _a(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function pt(e, t) {
  const a = (_a(e) - t + 7) % 7;
  return ie(O(e) - a);
}
function ft(e) {
  return { year: e.year, month: e.month, day: 1 };
}
function qa(e) {
  return { year: e.year, month: e.month, day: Re(e.year, e.month) };
}
function Ne(e, t) {
  const a = X(e.start);
  if (!a) return e;
  if (e.size === "week")
    return { ...e, start: E(pt(a, t)) };
  if (e.size === "month")
    return { ...e, start: E(ft(a)) };
  if (e.size === "custom") {
    const r = X(e.end ?? e.start) ?? a, [i, s] = O(a) <= O(r) ? [a, r] : [r, a];
    return { size: "custom", start: E(i), end: E(s) };
  }
  return { ...e, start: E(a) };
}
function ke(e) {
  const t = X(e.start);
  return t ? e.size === "day" ? t : e.size === "week" ? ie(O(t) + 6) : e.size === "month" ? qa(t) : X(e.end ?? e.start) ?? t : fe();
}
function We(e, t, a) {
  const r = Ne(e, t), i = X(r.start);
  if (!i) return r;
  if (r.size === "month") {
    const s = i.month + a, o = s < 1 ? { year: i.year - 1, month: 12, day: 1 } : s > 12 ? { year: i.year + 1, month: 1, day: 1 } : { year: i.year, month: s, day: 1 };
    return { size: "month", start: E(o) };
  }
  if (r.size === "week")
    return { size: "week", start: E(ie(O(i) + a * 7)) };
  if (r.size === "custom") {
    const s = O(ke(r)) - O(i) + 1, o = a * s;
    return {
      size: "custom",
      start: E(ie(O(i) + o)),
      end: E(ie(O(ke(r)) + o))
    };
  }
  return { size: "day", start: E(ie(O(i) + a)) };
}
function Ga(e, t, a) {
  return e === "month" ? { size: "month", start: E(ft(a)) } : e === "week" ? { size: "week", start: E(pt(a, t)) } : { size: "day", start: E(a) };
}
function Ua(e, t) {
  return U(e.start) === U(t.start) && e.size === t.size;
}
function fe() {
  const e = /* @__PURE__ */ new Date();
  return { year: e.getFullYear(), month: e.getMonth() + 1, day: e.getDate() };
}
function xe(e) {
  return m(Ya[e]);
}
function ve(e) {
  return `${e.day} ${xe(e.month)}`;
}
function gt(e, t, a = fe()) {
  const r = Ne(e, t), i = X(r.start);
  if (!i) return { text: "", spoken: "" };
  const s = ke(r);
  return r.size === "month" ? {
    text: `${ue(i.month)}/${i.year}`,
    spoken: `${xe(i.month)} ${i.year}`
  } : r.size === "week" ? {
    text: `${Qe(i)} – ${Qe(s)}`,
    spoken: `${ve(i)} ${m("period.spokenTo")} ${Ke(s, i)}`
  } : r.size === "custom" ? {
    text: `${E(i)} – ${E(s)}`,
    spoken: `${ve(i)} ${m("period.spokenTo")} ${Ke(s, i)}`
  } : {
    text: O(i) === O(a) ? m("dateWord.today") : E(i),
    spoken: `${i.day} ${xe(i.month)} ${i.year}`
  };
}
function Qe(e) {
  return `${ue(e.day)}/${ue(e.month)}`;
}
function Ke(e, t) {
  return e.year !== t.year ? `${ve(e)} ${e.year} ${t.year}` : e.month !== t.month ? `${ve(e)} ${e.year}` : `${e.day} ${xe(e.month)} ${e.year}`;
}
function W({
  label: e,
  onPress: t,
  onLongPress: a,
  disabled: r = !1,
  density: i = "regular",
  className: s,
  id: o,
  style: d,
  ref: c,
  children: l,
  ...h
}) {
  const { isPressed: u, pressProps: f } = H({ onPress: t, onLongPress: a, disabled: r }), p = [
    "mds-icon-button",
    i === "large" ? "mds-icon-button--large" : "",
    u ? "mds-icon-button--pressed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n(
    "button",
    {
      ref: c,
      id: o,
      style: d,
      ...h,
      ...f,
      type: "button",
      className: p,
      "aria-label": e,
      disabled: r,
      children: l
    }
  );
}
const vs = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
], $e = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], bt = {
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
function Wa({
  month: e,
  value: t,
  items: a,
  min: r,
  max: i,
  weekStart: s = 0,
  mode: o = "single",
  onChange: d,
  className: c,
  id: l,
  style: h,
  ref: u,
  ...f
}) {
  const p = fe(), b = ce(() => {
    const P = e.split("/");
    if (P.length === 2) {
      const I = Number.parseInt(P[1], 10), T = Number.parseInt(P[0], 10);
      if (Number.isFinite(I) && Number.isFinite(T) && T >= 1 && T <= 12)
        return { year: I, month: T };
    }
    return { year: p.year, month: p.month };
  }, [e, p.year, p.month]), k = ce(
    () => Ka(b.year, b.month, s),
    [b.year, b.month, s]
  ), x = o === "single" && typeof t == "string" ? t : void 0, v = o === "range" && t !== void 0 && typeof t != "string" ? t : void 0, y = k.flat().find((P) => P !== null)?.date, w = ["mds-month-grid", `mds-month-grid--${o}`, c].filter(Boolean).join(" "), C = m("month.srGrid", { month: m(bt[b.month]), year: b.year }), M = (P) => {
    if (o === "single") {
      d?.(P.date);
      return;
    }
    if (o === "range") {
      if (v === void 0 || v.start === void 0 || v.end !== void 0) {
        d?.({ start: P.date });
        return;
      }
      if (U(P.date) <= U(v.start)) {
        d?.({ start: P.date });
        return;
      }
      d?.({ start: v.start, end: P.date });
    }
  };
  return /* @__PURE__ */ g(
    "div",
    {
      ref: u,
      id: l,
      style: h,
      className: w,
      role: "grid",
      "aria-label": C,
      "data-month": `${String(b.month).padStart(2, "0")}/${b.year}`,
      onKeyDown: o === "view" ? void 0 : (P) => er(P),
      ...f,
      children: [
        /* @__PURE__ */ n("div", { className: "mds-month-days", role: "row", children: $e.map((P, I) => /* @__PURE__ */ n("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: m($e[(I + s) % 7]) }, I)) }),
        k.map((P, I) => /* @__PURE__ */ n("div", { className: "mds-month-week", role: "row", children: P.map((T, j) => {
          if (!T)
            return /* @__PURE__ */ n("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, j);
          const B = T.date === y;
          return /* @__PURE__ */ n(
            Qa,
            {
              day: T,
              selected: x === T.date,
              rangeStart: v?.start === T.date,
              rangeEnd: v?.end === T.date,
              inRange: v?.start !== void 0 && v?.end !== void 0 && U(v.start) <= U(T.date) && U(T.date) <= U(v.end),
              count: a?.[T.date] ?? 0,
              disabled: r !== void 0 && U(T.date) < U(r) || i !== void 0 && U(T.date) > U(i),
              focusable: B,
              mode: o,
              isToday: O(T) === O(p),
              onPick: M
            },
            T.date
          );
        }) }, I))
      ]
    }
  );
}
function Qa({
  day: e,
  selected: t,
  rangeStart: a,
  rangeEnd: r,
  inRange: i,
  count: s,
  disabled: o,
  focusable: d,
  mode: c,
  isToday: l,
  onPick: h
}) {
  const u = c !== "view" && !o, { isPressed: f, pressProps: p } = H({
    onPress: () => h(e),
    disabled: !u
  }), b = Xa(e, l, s), k = [
    "mds-month-cell-button",
    t || a || r ? "mds-month-cell-button--selected" : "",
    i ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    l ? "mds-month-cell-button--today" : "",
    f ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), x = /* @__PURE__ */ g("span", { className: s >= 1 ? "mds-month-dots" : "mds-month-dots mds-month-dots--empty", "aria-hidden": "true", children: [
    s >= 1 ? /* @__PURE__ */ n("span", { className: "mds-month-dot" }) : null,
    s >= 2 ? /* @__PURE__ */ n("span", { className: "mds-month-dot" }) : null,
    s >= 3 ? /* @__PURE__ */ n("span", { className: "mds-month-dot" }) : null
  ] }), v = /* @__PURE__ */ n("span", { className: "mds-month-mark", children: /* @__PURE__ */ n("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) });
  return /* @__PURE__ */ n("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": t || a || r || i ? !0 : void 0, children: c === "view" ? /* @__PURE__ */ g("span", { className: "mds-month-cell-static", "data-day": e.date, children: [
    v,
    x
  ] }) : /* @__PURE__ */ g(
    "button",
    {
      type: "button",
      className: k,
      "aria-label": b,
      disabled: o,
      tabIndex: d ? 0 : -1,
      "data-day": e.date,
      ...u ? p : {},
      children: [
        v,
        x
      ]
    }
  ) });
}
function Ka(e, t, a) {
  const r = Re(e, t), i = (new Date(Date.UTC(e, t - 1, 1)).getUTCDay() - a + 7) % 7, s = [];
  for (let d = 0; d < i; d += 1) s.push(null);
  for (let d = 1; d <= r; d += 1)
    s.push({ year: e, month: t, day: d, date: E({ year: e, month: t, day: d }) });
  for (; s.length % 7 !== 0; ) s.push(null);
  const o = [];
  for (let d = 0; d < s.length; d += 7) o.push(s.slice(d, d + 7));
  return o;
}
function Xa(e, t, a) {
  let r = m("month.srCell", {
    day: e.day,
    month: m(bt[e.month]),
    weekday: m($e[Ja(e)])
  });
  return t && (r = m("month.srCellToday", { name: r, today: m("dateWord.today") })), a > 0 && (r = m("month.srCellCount", { name: r, counted: st(a, it.dayItems) })), r;
}
function Ja(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function er(e) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  const t = document.activeElement;
  if (!t || !t.dataset.day) return;
  const a = tr(t.dataset.day);
  if (!a) return;
  e.preventDefault();
  const r = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : e.key === "ArrowUp" ? -7 : 7, i = E(ie(O(a) + r)), s = e.currentTarget.querySelector(`button[data-day="${i}"]`);
  s && !s.disabled && s.focus();
}
function tr(e) {
  const t = e.split("/");
  if (t.length !== 3) return;
  const a = Number.parseInt(t[0], 10), r = Number.parseInt(t[1], 10), i = Number.parseInt(t[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)))
    return { year: i, month: r, day: a };
}
const ys = [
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
function se({
  variant: e = "primary",
  mode: t = "surface",
  size: a = "md",
  loading: r = !1,
  leading: i,
  trailing: s,
  onPress: o,
  onLongPress: d,
  disabled: c = !1,
  className: l,
  id: h,
  style: u,
  ref: f,
  children: p,
  ...b
}) {
  const { isPressed: k, pressProps: x } = H({
    onPress: o,
    onLongPress: d,
    disabled: c || r
  }), v = lt(r), y = [
    "mds-button",
    `mds-button--${e}`,
    `mds-button--${a}`,
    t === "canvas" ? "mds-button--on-canvas" : "",
    k ? "mds-button--pressed" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "button",
    {
      ref: f,
      id: h,
      style: u,
      ...b,
      ...x,
      type: "button",
      className: y,
      disabled: c,
      "aria-busy": r || void 0,
      children: [
        v ? /* @__PURE__ */ n("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : i ? /* @__PURE__ */ n("span", { className: "mds-button-icon", children: i }) : null,
        /* @__PURE__ */ n("span", { className: "mds-button-label", children: p }),
        s ? /* @__PURE__ */ n("span", { className: "mds-button-icon", children: s }) : null
      ]
    }
  );
}
const ws = [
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
function ze({
  label: e,
  onPress: t,
  loading: a = !1,
  disabled: r = !1,
  caption: i,
  onRetry: s,
  leading: o = !0,
  trailing: d,
  className: c,
  id: l,
  style: h,
  ref: u,
  ...f
}) {
  const p = zt(), b = p.keyboardHeight > 0 ? {
    bottom: `calc(${p.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, k = ["mds-action-bar", o ? "mds-action-bar--more" : "", c].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "div",
    {
      ref: u,
      id: l,
      style: { ...b, ...h },
      className: k,
      role: "group",
      "aria-label": e,
      ...f,
      children: [
        i ? /* @__PURE__ */ n(se, { variant: "text", onPress: s, className: "mds-action-bar-secondary", children: i }) : null,
        /* @__PURE__ */ n(
          se,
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
const Ns = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function kt({
  leading: e,
  value: t,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: o,
  style: d,
  ref: c,
  ...l
}) {
  return /* @__PURE__ */ n(
    "div",
    {
      ref: c,
      id: o,
      style: d,
      className: ["mds-segmented", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      ...l,
      children: e.map((h) => /* @__PURE__ */ n(
        nr,
        {
          segment: h,
          selected: h.value === t,
          disabled: r || h.disabled === !0,
          onChange: a
        },
        h.value
      ))
    }
  );
}
function nr({
  segment: e,
  selected: t,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = H({ onPress: () => r(e.value), disabled: a }), o = [
    "mds-segmented-segment",
    t ? "mds-segmented-segment--selected" : "",
    i ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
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
const As = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], Be = /* @__PURE__ */ new Set();
function ne({
  label: e,
  variant: t = "detail",
  children: a,
  onDismiss: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...c
}) {
  const l = V(null), [h, u] = A(0), [f, p] = A(!1), [b, k] = A(!1), x = V(0), v = V(0), y = V(0), w = V(null), C = V(r);
  R(() => {
    C.current = r;
  }, [r]);
  const M = Y(() => {
    w.current?.focus?.(), C.current();
  }, []), [P] = A(() => /* @__PURE__ */ Symbol("sheet")), [I] = A(() => (Be.add(P), Be.size >= 2 ? 2 : 1));
  R(
    () => () => {
      Be.delete(P);
    },
    [P]
  );
  const T = () => {
    const S = l.current?.querySelector(".mds-sheet-panel");
    return S ? S.getBoundingClientRect().height * 0.3 : 0;
  }, j = Y(() => {
    if (b) return;
    w.current = document.activeElement ?? null, k(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (Z) => setTimeout(() => Z(performance.now()), 0))(() => {
      const Z = l.current?.querySelector(".mds-sheet-panel");
      if (!Z) {
        M();
        return;
      }
      const _ = getComputedStyle(Z).transitionDuration, de = _ && _ !== "0s" && _ !== "";
      if (Z.style.transform = "translateY(100%)", !de) {
        M();
        return;
      }
      const ae = (Pe) => {
        Pe.propertyName === "transform" && (Z.removeEventListener("transitionend", ae), M());
      };
      Z.addEventListener("transitionend", ae);
    });
  }, [b, M]), B = (S) => {
    if (!f) return;
    const Z = performance.now(), _ = Z - y.current;
    _ > 0 && (x.current = (S.clientY - v.current) / _), v.current = S.clientY, y.current = Z, u(Math.max(0, S.clientY - N.current));
  }, N = V(0), $ = (S) => {
    const Z = S.target, _ = l.current?.querySelector(".mds-sheet-body");
    if (!(_?.contains(Z) && _ && _.scrollTop > 0)) {
      if (b) {
        const ae = l.current?.querySelector(".mds-sheet-panel");
        ae && (ae.style.transform = h ? `translateY(${h}px)` : ""), k(!1);
      }
      x.current = 0, v.current = S.clientY, y.current = performance.now(), p(!0), S.currentTarget.setPointerCapture?.(S.pointerId);
    }
  }, D = () => {
    if (!f) return;
    p(!1);
    const S = h > T(), Z = x.current > 0.6;
    S || Z ? j() : u(0);
  };
  R(() => {
    const S = (Z) => {
      Z.key === "Escape" && j();
    };
    return window.addEventListener("keydown", S), () => window.removeEventListener("keydown", S);
  }, [j]);
  const L = [
    "mds-sheet",
    t === "form" ? "mds-sheet--form" : "",
    I === 2 ? "mds-sheet--stacked" : "",
    f ? "mds-sheet--dragging" : "",
    b ? "mds-sheet--closing" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "div",
    {
      ref: (S) => {
        l.current = S, typeof d == "function" ? d(S) : d && (d.current = S);
      },
      id: s,
      style: o,
      className: L,
      "data-ds-sheet-level": String(I),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": e,
      ...c,
      children: [
        /* @__PURE__ */ n(
          "div",
          {
            className: "mds-sheet-scrim",
            onClick: () => j(),
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ g(
          "div",
          {
            className: "mds-sheet-panel",
            style: h ? { transform: `translateY(${h}px)` } : void 0,
            children: [
              /* @__PURE__ */ g(
                "div",
                {
                  className: "mds-sheet-grab",
                  onPointerDown: (S) => {
                    N.current = S.clientY - h, $(S);
                  },
                  onPointerMove: B,
                  onPointerUp: D,
                  onPointerCancel: D,
                  children: [
                    /* @__PURE__ */ n("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                    /* @__PURE__ */ n("header", { className: "mds-sheet-header", children: /* @__PURE__ */ n("h2", { className: "mds-sheet-title mds-type-title-section", children: e }) })
                  ]
                }
              ),
              /* @__PURE__ */ n("div", { className: "mds-sheet-close", children: /* @__PURE__ */ n(W, { label: e, onPress: j, children: /* @__PURE__ */ n(un, {}) }) }),
              /* @__PURE__ */ n("div", { className: "mds-sheet-body", children: a })
            ]
          }
        )
      ]
    }
  );
}
const Ps = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked"
], xt = ["day", "week", "month"];
function ar({
  value: e,
  items: t = xt,
  max: a,
  weekStart: r = 0,
  onChange: i,
  className: s,
  id: o,
  style: d,
  ref: c,
  ...l
}) {
  const [h, u] = A(!1), f = Ne(e, r), p = fe(), b = gt(f, r, p), k = We(f, r, 1), x = X(a), v = x !== void 0 && O(ke(k)) > O(x), y = f.size === "day" || f.size === "week" || f.size === "month" ? Ga(f.size, r, p) : void 0, w = y !== void 0 && !Ua(f, y), C = ["mds-period-switcher", s].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("div", { ref: c, id: o, style: d, className: C, "data-size": f.size, ...l, children: [
    /* @__PURE__ */ n(
      W,
      {
        label: m(Xe(f.size, -1)),
        onPress: () => i?.(We(f, r, -1)),
        children: /* @__PURE__ */ n(dn, {})
      }
    ),
    t.length === 1 ? /* @__PURE__ */ n(ir, { text: b.text }) : /* @__PURE__ */ n(
      rr,
      {
        name: m("period.srName", { spoken: b.spoken }),
        text: b.text,
        onOpen: () => u(!0)
      }
    ),
    /* @__PURE__ */ n(
      W,
      {
        label: m(Xe(f.size, 1)),
        onPress: () => i?.(k),
        disabled: v,
        children: /* @__PURE__ */ n(Le, { size: 24 })
      }
    ),
    w && y ? /* @__PURE__ */ n(
      se,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        onPress: () => i?.(y),
        children: m(lr(f.size))
      }
    ) : null,
    /* @__PURE__ */ n("span", { className: "mds-visually-hidden", "aria-live": "polite", children: b.spoken }),
    h && t.length > 1 ? /* @__PURE__ */ n(
      sr,
      {
        value: f,
        items: t,
        weekStart: r,
        onResize: (M) => {
          i?.(M), u(!1);
        },
        onDismiss: () => u(!1)
      }
    ) : null
  ] });
}
function rr({
  name: e,
  text: t,
  onOpen: a
}) {
  const { isPressed: r, pressProps: i } = H({ onPress: a }), s = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("button", { type: "button", className: s, "aria-label": e, ...i, children: [
    /* @__PURE__ */ n("span", { className: "mds-period-label-text mds-type-label-strong", children: t }, t),
    /* @__PURE__ */ n(ct, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function ir({ text: e }) {
  return /* @__PURE__ */ n("span", { className: "mds-period-label", children: /* @__PURE__ */ n("span", { className: "mds-period-label-text mds-type-label-strong", children: e }, e) });
}
function sr({
  value: e,
  items: t,
  weekStart: a,
  onResize: r,
  onDismiss: i
}) {
  const [s, o] = A(!1), d = xt.filter((c) => t.includes(c)).map((c) => ({
    value: c,
    label: m(dr(c))
  }));
  return /* @__PURE__ */ g(ne, { label: m("period.sheetTitle"), onDismiss: i, children: [
    d.length > 1 ? /* @__PURE__ */ n(
      kt,
      {
        label: m("period.sizeGroup"),
        leading: d,
        value: e.size === "custom" ? "" : e.size,
        onChange: (c) => {
          r(Ne({ size: c, start: e.start }, a));
        }
      }
    ) : null,
    t.includes("custom") ? /* @__PURE__ */ n(or, { armed: s, onArm: () => o(!0) }) : null,
    s ? /* @__PURE__ */ n(ze, { label: m("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function or({ armed: e, onArm: t }) {
  const { isPressed: a, pressProps: r } = H({ onPress: t }), i = [
    "mds-period-custom",
    e ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n("button", { type: "button", className: i, "aria-pressed": e, ...r, children: /* @__PURE__ */ n("span", { className: "mds-period-custom-text mds-type-body-strong", children: m("period.custom") }) });
}
function dr(e) {
  return e === "day" ? "period.day" : e === "week" ? "period.week" : e === "month" ? "period.month" : "period.custom";
}
function Xe(e, t) {
  return e === "day" ? t === -1 ? "period.srDayPrev" : "period.srDayNext" : e === "week" ? t === -1 ? "period.srWeekPrev" : "period.srWeekNext" : e === "month" ? t === -1 ? "period.srMonthPrev" : "period.srMonthNext" : t === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function lr(e) {
  return e === "week" ? "period.thisWeek" : e === "month" ? "period.thisMonth" : "period.today";
}
const Ss = [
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
function vt({ label: e, value: t, min: a, max: r, onChange: i, onDismiss: s }) {
  const [o, d] = A(() => {
    const l = X(t) ?? fe();
    return { size: "month", start: `01/${String(l.month).padStart(2, "0")}/${l.year}` };
  }), c = o.start.slice(3);
  return /* @__PURE__ */ g(ne, { label: e, onDismiss: s, children: [
    /* @__PURE__ */ n(ar, { items: ["month"], value: o, onChange: d }),
    /* @__PURE__ */ n(
      Wa,
      {
        className: "mds-date-sheet-grid",
        month: c,
        mode: "single",
        weekStart: 0,
        value: cr(t, c) ? t : void 0,
        min: a,
        max: r,
        onChange: (l) => typeof l == "string" && i?.(l)
      },
      c
    )
  ] });
}
function cr(e, t) {
  const a = X(e);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === t : !1;
}
function Hs({
  label: e,
  value: t,
  min: a,
  max: r,
  onChange: i,
  optional: s = !1,
  disabled: o = !1,
  state: d = "idle",
  className: c,
  id: l,
  style: h,
  ref: u,
  ...f
}) {
  const [p, b] = A(!1), k = [
    "mds-date-field",
    d === "error" ? "mds-date-field--error" : "",
    o ? "mds-date-field--disabled" : "",
    c
  ].filter(Boolean).join(" "), x = t !== void 0 ? gt({ size: "day", start: t }, 0).spoken : void 0, v = x !== void 0 ? m("datePicker.srName", { label: e, date: x }) : e;
  return /* @__PURE__ */ g("span", { ref: u, id: l, style: h, className: k, ...f, children: [
    /* @__PURE__ */ n("span", { className: "mds-date-field-label mds-type-label", children: e }),
    /* @__PURE__ */ n(
      mr,
      {
        name: v,
        text: t,
        disabled: o,
        error: d === "error",
        onOpen: () => b(!0),
        hasValue: t !== void 0,
        optional: s,
        onClearValue: () => i?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ n("span", { className: "mds-date-field-error mds-type-caption", children: m("dateQuick.choose") }) : null,
    p ? /* @__PURE__ */ n(
      vt,
      {
        label: e,
        value: t,
        min: a,
        max: r,
        onChange: (y) => {
          i?.(y), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function mr({
  name: e,
  text: t,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  optional: o,
  onClearValue: d
}) {
  const { isPressed: c, pressProps: l } = H({ onPress: i, disabled: a }), h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    c ? "mds-picker-field-box--pressed" : "",
    r ? "mds-date-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ g(
      "button",
      {
        type: "button",
        className: h,
        "aria-label": e,
        disabled: a,
        ...l,
        children: [
          t ? /* @__PURE__ */ n("span", { className: "mds-date-field-text", children: t }) : /* @__PURE__ */ n("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ n(ht, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    o && s ? /* @__PURE__ */ n(W, { label: m("sr.clear"), disabled: a, onPress: d, children: /* @__PURE__ */ n(pe, { size: 20 }) }) : null
  ] });
}
const Bs = [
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
function Me(e) {
  if (!e) return Number.NaN;
  const t = e.split("/");
  if (t.length !== 3) return Number.NaN;
  const a = Number.parseInt(t[0], 10), r = Number.parseInt(t[1], 10), i = Number.parseInt(t[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i) ? Number.NaN : i * 1e4 + r * 100 + a;
}
function Ms({
  label: e,
  value: t,
  items: a,
  min: r,
  max: i,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: c,
  id: l,
  style: h,
  ref: u,
  ...f
}) {
  const [p, b] = A(!1), k = a.some((w) => w.value === t), x = t !== void 0 && !k ? t : void 0, v = (w) => {
    const C = Me(w), M = Me(r), P = Me(i);
    return !!(Number.isFinite(C) && Number.isFinite(M) && C < M || Number.isFinite(C) && Number.isFinite(P) && C > P);
  }, y = [
    "mds-date-quick",
    d === "error" ? "mds-date-quick--error" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "div",
    {
      ref: u,
      id: l,
      style: h,
      className: y,
      role: "radiogroup",
      "aria-label": e,
      "data-value": t ?? "",
      ...f,
      children: [
        /* @__PURE__ */ g("div", { className: "mds-date-quick-row", children: [
          a.map((w) => /* @__PURE__ */ n(
            ur,
            {
              item: w,
              selected: w.value === t,
              disabled: o || v(w.value),
              onChange: s
            },
            w.value
          )),
          /* @__PURE__ */ n(
            hr,
            {
              customDate: x,
              disabled: o,
              onChange: s,
              onOpenSheet: () => b(!0)
            }
          )
        ] }),
        d === "error" ? /* @__PURE__ */ n("span", { className: "mds-date-quick-error mds-type-caption", children: m("dateQuick.choose") }) : null,
        p ? /* @__PURE__ */ n(
          vt,
          {
            label: m("dateQuick.other"),
            value: x,
            min: r,
            max: i,
            onChange: (w) => {
              s?.(w), b(!1);
            },
            onDismiss: () => b(!1)
          }
        ) : null
      ]
    }
  );
}
function ur({
  item: e,
  selected: t,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = H({ onPress: () => r?.(e.value), disabled: a }), o = [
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
function hr({
  customDate: e,
  disabled: t,
  onChange: a,
  onOpenSheet: r
}) {
  const i = e !== void 0, { isPressed: s, pressProps: o } = H({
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
      children: i ? /* @__PURE__ */ n("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: e }) : /* @__PURE__ */ g(K, { children: [
        /* @__PURE__ */ n(ht, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ n("span", { className: "mds-filter-chip-label", children: m("dateQuick.other") })
      ] })
    }
  );
}
const Cs = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function pr(e) {
  return e < 10 ? `0${e}` : String(e);
}
function yt(e) {
  const t = Math.max(0, Math.min(1439, Math.round(e))), a = Math.floor(t / 60), r = t % 60, i = a < 12, o = `${a % 12 === 0 ? 12 : a % 12}:${pr(r)}`;
  return {
    text: `${o} ${m(i ? "time.am" : "time.pm")}`,
    spoken: `${o} ${m(i ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const Je = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function Ts({
  label: e,
  value: t,
  step: a = 15,
  min: r,
  max: i,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: c,
  id: l,
  style: h,
  ref: u,
  ...f
}) {
  const [p, b] = A(!1), k = t !== void 0 ? yt(t) : void 0, x = [
    "mds-time-field",
    d === "error" ? "mds-time-field--error" : "",
    o ? "mds-time-field--disabled" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("span", { ref: u, id: l, style: h, className: x, ...f, children: [
    /* @__PURE__ */ n("span", { className: "mds-time-field-label mds-type-label", children: e }),
    /* @__PURE__ */ n(
      fr,
      {
        label: e,
        formatted: k,
        disabled: o,
        error: d === "error",
        onOpen: () => b(!0),
        hasValue: t !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ n("span", { className: "mds-time-field-error mds-type-caption", children: m("timePicker.choose") }) : null,
    p ? /* @__PURE__ */ n(
      gr,
      {
        label: e,
        value: t,
        step: a,
        min: r,
        max: i,
        onApply: (v) => {
          s?.(v), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function fr({
  label: e,
  formatted: t,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: d, pressProps: c } = H({ onPress: i, disabled: a }), l = t ? m("timePicker.srName", { label: e, time: t.spoken }) : e, h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    d ? "mds-picker-field-box--pressed" : "",
    r ? "mds-time-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ g(
      "button",
      {
        type: "button",
        className: h,
        "aria-label": l,
        disabled: a,
        "data-ds-exempt": "",
        ...c,
        children: [
          t ? /* @__PURE__ */ n("span", { className: "mds-time-field-text", children: t.text }) : /* @__PURE__ */ n("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ n(ca, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    s ? /* @__PURE__ */ n(W, { label: m("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ n(pe, { size: 20 }) }) : null
  ] });
}
function gr({
  label: e,
  value: t,
  step: a,
  min: r,
  max: i,
  onApply: s,
  onDismiss: o
}) {
  const [d, c] = A(t), [l, h] = A(t !== void 0 && t >= 720 ? "pm" : "am"), u = d !== void 0 ? yt(d) : void 0, f = l === "am", p = br(a), b = (y) => (r === void 0 || y >= r) && (i === void 0 || y <= i), k = (y) => p.some((w) => b(Ce(y, w, f))), x = (y) => Je.some((w) => b(Ce(w, y, f))), v = () => {
    d !== void 0 && s(d);
  };
  return /* @__PURE__ */ g(ne, { variant: "form", label: e, onDismiss: o, children: [
    /* @__PURE__ */ n("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ n("span", { className: "mds-time-sheet-value mds-type-number-lg", children: u ? u.text : m("money.missing") }) }),
    /* @__PURE__ */ n(
      kt,
      {
        label: m("time.periodGroup"),
        leading: [
          { value: "am", label: m("time.am") },
          { value: "pm", label: m("time.pm") }
        ],
        value: l,
        onChange: (y) => {
          if (h(y === "pm" ? "pm" : "am"), d === void 0) return;
          const w = Math.floor(d / 60), C = w % 12 === 0 ? 12 : w % 12, M = y === "pm" ? 12 : 0, P = C % 12 + M;
          c(P * 60 + d % 60);
        }
      }
    ),
    /* @__PURE__ */ n(
      et,
      {
        title: m("time.hour"),
        options: Je.map((y) => ({
          value: String(y),
          label: String(y),
          disabled: !k(y)
        })),
        selected: d === void 0 ? void 0 : String(Math.floor(d / 60) % 12 === 0 ? 12 : Math.floor(d / 60) % 12),
        onChange: (y) => {
          const w = Number.parseInt(y, 10), C = d === void 0 ? 0 : d % 60;
          c(Ce(w, C, f));
        }
      }
    ),
    /* @__PURE__ */ n(
      et,
      {
        title: m("time.minutes"),
        options: p.map((y) => ({
          value: String(y),
          label: y < 10 ? `0${y}` : String(y),
          disabled: !x(y)
        })),
        selected: d === void 0 ? void 0 : String(d % 60),
        onChange: (y) => {
          const w = Number.parseInt(y, 10), C = d === void 0 ? 12 : Math.floor(d / 60);
          c(C * 60 + w);
        }
      }
    ),
    /* @__PURE__ */ n(ze, { label: m("timePicker.apply"), onPress: v, disabled: d === void 0, leading: !0 })
  ] });
}
function Ce(e, t, a) {
  return (e % 12 + (a ? 0 : 12)) * 60 + t;
}
function br(e) {
  const t = e > 0 && 60 % e === 0 ? e : 15;
  return Array.from({ length: 60 / t }, (a, r) => r * t);
}
function et({
  title: e,
  options: t,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ g("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ n("span", { className: "mds-time-slot-title mds-type-label-strong", children: e }),
    /* @__PURE__ */ n("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": e, children: t.map((i) => /* @__PURE__ */ n(
      kr,
      {
        option: i,
        selected: i.value === a,
        onChange: r
      },
      i.value
    )) })
  ] });
}
function kr({
  option: e,
  selected: t,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = H({ onPress: () => a(e.value), disabled: e.disabled }), s = [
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
const Zs = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function xr(e) {
  return e === 1 ? m("duration.hourOne") : e === 2 ? m("duration.hourTwo") : `${e} ${e >= 3 && e <= 10 ? m("duration.hourFew") : m("duration.hourMany")}`;
}
function vr(e) {
  return e === 1 ? m("duration.minuteOne") : e === 2 ? m("duration.minuteTwo") : `${e} ${e >= 3 && e <= 10 ? m("duration.minuteFew") : m("duration.minuteMany")}`;
}
function Ve(e) {
  const t = Math.max(0, Math.min(1440, Math.round(e))), a = Math.floor(t / 60), r = t % 60, i = [];
  return a > 0 && i.push(xr(a)), r === 30 && a > 0 ? i.push(m("duration.half")) : r > 0 && i.push(`${a > 0 ? m("duration.and") : ""}${vr(r)}`), i.join(" ");
}
const yr = [15, 30, 45, 60, 90, 120, 180, 240];
function js({
  label: e,
  value: t,
  min: a = 15,
  max: r = 720,
  step: i = 15,
  onChange: s,
  disabled: o = !1,
  className: d,
  id: c,
  style: l,
  ref: h,
  ...u
}) {
  const [f, p] = A(!1), b = [
    "mds-duration-field",
    o ? "mds-duration-field--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("span", { ref: h, id: c, style: l, className: b, ...u, children: [
    /* @__PURE__ */ n("span", { className: "mds-duration-field-label mds-type-label", children: e }),
    /* @__PURE__ */ n(
      wr,
      {
        label: e,
        text: t !== void 0 ? Ve(t) : void 0,
        disabled: o,
        onOpen: () => p(!0),
        hasValue: t !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    f ? /* @__PURE__ */ n(
      Nr,
      {
        label: e,
        value: t,
        min: a,
        max: r,
        step: i,
        onApply: (k) => {
          s?.(k), p(!1);
        },
        onDismiss: () => p(!1)
      }
    ) : null
  ] });
}
function wr({
  label: e,
  text: t,
  disabled: a,
  onOpen: r,
  hasValue: i,
  onClearValue: s
}) {
  const { isPressed: o, pressProps: d } = H({ onPress: r, disabled: a }), c = t ? m("durationPicker.srName", { label: e, duration: t }) : e, l = [
    "mds-text-field-input",
    "mds-picker-field-box",
    o ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        className: l,
        "aria-label": c,
        disabled: a,
        "data-ds-exempt": "",
        ...d,
        children: /* @__PURE__ */ n("span", { className: "mds-duration-field-text", children: t ?? "" })
      }
    ),
    i ? /* @__PURE__ */ n(W, { label: m("sr.clear"), disabled: a, onPress: s, children: /* @__PURE__ */ n(pe, { size: 20 }) }) : null
  ] });
}
function Nr({
  label: e,
  value: t,
  min: a,
  max: r,
  step: i,
  onApply: s,
  onDismiss: o
}) {
  const [d, c] = A(t), l = d !== void 0 ? Ve(d) : void 0;
  return /* @__PURE__ */ g(ne, { label: e, onDismiss: o, children: [
    /* @__PURE__ */ n("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ n("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: l ?? m("money.missing") }) }),
    /* @__PURE__ */ n("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": m("duration.common"), children: yr.map((h) => /* @__PURE__ */ n(
      Ar,
      {
        label: Ve(h),
        selected: d === h,
        onChange: () => c(h)
      },
      h
    )) }),
    /* @__PURE__ */ g("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ n("span", { className: "mds-duration-other-title mds-type-label-strong", children: m("duration.other") }),
      /* @__PURE__ */ n(
        za,
        {
          label: m("duration.other"),
          value: d,
          min: a,
          max: r,
          step: i,
          onChange: (h) => c(Math.min(Math.max(h, a), r))
        }
      ),
      /* @__PURE__ */ n("span", { className: "mds-visually-hidden", "aria-live": "polite", children: l ?? "" }),
      /* @__PURE__ */ n("span", { className: "mds-duration-other-text mds-type-body", children: l ?? "" })
    ] }),
    /* @__PURE__ */ n(
      ze,
      {
        label: m("durationPicker.apply"),
        onPress: () => d !== void 0 && s(d),
        disabled: d === void 0,
        leading: !0
      }
    )
  ] });
}
function Ar({
  label: e,
  selected: t,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = H({ onPress: a }), s = [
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
const $s = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function Pr({
  label: e,
  trailing: t,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  return /* @__PURE__ */ g(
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
const Vs = ["default", "withAction"], Sr = {
  done: En,
  waiting: Rn
};
function Hr(e) {
  let t = e.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return t.length > a.length && t.startsWith(a) && (t = t.slice(a.length)), t ? Array.from(t)[0] : void 0;
}
function Ae({
  size: e = "md",
  variant: t = "surface",
  value: a,
  tone: r,
  children: i,
  className: s,
  id: o,
  style: d,
  ref: c,
  ...l
}) {
  const h = r === "done" || r === "waiting" ? Sr[r] : null, u = i ? void 0 : a ? Hr(a) : void 0, f = [
    "mds-entity-mark",
    `mds-entity-mark--${e}`,
    t === "canvas" ? "mds-entity-mark--canvas" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("span", { ref: c, id: o, style: d, className: f, "aria-hidden": "true", ...l, children: [
    i ?? (u ? /* @__PURE__ */ n("span", { className: "mds-entity-mark-initial", children: u }) : null),
    h ? /* @__PURE__ */ n("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ n(h, { size: 14 }) }) : null
  ] });
}
const Is = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImageRule"
];
function tt(e) {
  return e != null && typeof e != "string";
}
function wt({
  leading: e,
  tone: t,
  label: a,
  caption: r,
  value: i,
  trailing: s,
  onPress: o,
  landed: d = !1,
  disabled: c = !1,
  className: l,
  id: h,
  style: u,
  ref: f,
  ...p
}) {
  const { isPressed: b, pressProps: k } = H({ onPress: () => o?.(), disabled: c }), x = o !== void 0, v = [
    "mds-object-row",
    tt(e) ? "mds-object-row--icon" : "",
    b ? "mds-object-row--pressed" : "",
    d ? "mds-object-row--landed" : "",
    c ? "mds-object-row--disabled" : "",
    x ? "" : "mds-object-row--passive",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    x ? "button" : "div",
    {
      ref: f,
      id: h,
      style: u,
      type: x ? "button" : void 0,
      className: v,
      disabled: x ? c : void 0,
      ...x ? k : {},
      ...p,
      children: [
        tt(e) ? (
          /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
             icon 20 in text-secondary — no 44 mark box, a row-plain height. */
          /* @__PURE__ */ n("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: e })
        ) : /* @__PURE__ */ n(Ae, { size: "md", tone: t, value: typeof e == "string" ? e : a }),
        /* @__PURE__ */ g("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ n("span", { className: "mds-object-row-title mds-type-body-strong", children: a }),
          r ? /* @__PURE__ */ n("span", { className: "mds-object-row-caption mds-type-caption", children: r }) : null
        ] }),
        i !== void 0 || s ? /* @__PURE__ */ g("span", { className: "mds-object-row-end", children: [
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
const Fs = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function Te({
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
const Ds = ["body", "caption", "hero", "mark"], Br = [0, 1, 2];
function Ls({
  label: e,
  value: t,
  items: a = [],
  mode: r = "client",
  loading: i = !1,
  onChange: s,
  disabled: o = !1,
  state: d = "idle",
  className: c,
  id: l,
  style: h,
  ref: u,
  ...f
}) {
  const [p, b] = A(!1), k = [
    "mds-party-field",
    d === "error" ? "mds-party-field--error" : "",
    o ? "mds-party-field--disabled" : "",
    c
  ].filter(Boolean).join(" "), x = t !== void 0 ? m("party.srName", { label: e, name: t.label }) : m("party.srNone", { label: e });
  return /* @__PURE__ */ g("span", { ref: u, id: l, style: h, className: k, ...f, children: [
    /* @__PURE__ */ n("span", { className: "mds-party-field-label mds-type-label", children: e }),
    /* @__PURE__ */ n(
      Mr,
      {
        name: x,
        party: t,
        disabled: o,
        error: d === "error",
        onOpen: () => b(!0),
        hasValue: t !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ n("span", { className: "mds-party-field-error mds-type-caption", children: m("party.choose") }) : null,
    p ? /* @__PURE__ */ n(
      Cr,
      {
        label: e,
        value: t,
        items: a,
        mode: r,
        loading: i,
        onPick: (v) => {
          s?.(v), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function Mr({
  name: e,
  party: t,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: o
}) {
  const { isPressed: d, pressProps: c } = H({ onPress: i, disabled: a }), l = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    d ? "mds-picker-field-box--pressed" : "",
    r ? "mds-party-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        className: l,
        "aria-label": e,
        disabled: a,
        ...c,
        children: t ? /* @__PURE__ */ g(K, { children: [
          /* @__PURE__ */ n(Ae, { size: "sm", value: t.label }),
          /* @__PURE__ */ n("span", { className: "mds-party-field-name mds-type-body", children: t.label })
        ] }) : /* @__PURE__ */ n("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    s ? /* @__PURE__ */ n(W, { label: m("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ n(pe, { size: 20 }) }) : null
  ] });
}
function Cr({
  label: e,
  value: t,
  items: a,
  mode: r,
  loading: i,
  onPick: s,
  onDismiss: o
}) {
  const [d, c] = A(""), l = V(null);
  R(() => {
    l.current?.querySelector("input")?.focus();
  }, []);
  const h = d.trim().toLowerCase(), u = h ? a.filter((k) => k.label.toLowerCase().includes(h)) : a, f = h && a.some((k) => k.label.trim().toLowerCase() === h), p = d.trim(), b = p !== "" && !f;
  return /* @__PURE__ */ n(ne, { label: e, onDismiss: o, children: /* @__PURE__ */ g("div", { ref: l, className: "mds-party-sheet", children: [
    /* @__PURE__ */ n(
      $a,
      {
        label: e,
        placeholder: m("search.in", { area: e }),
        value: d,
        onChange: c
      }
    ),
    i ? /* @__PURE__ */ n("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: Br.map((k) => /* @__PURE__ */ g("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ n(Te, { variant: "mark" }),
      /* @__PURE__ */ g("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ n(Te, { variant: "body" }),
        /* @__PURE__ */ n(Te, { variant: "caption" })
      ] })
    ] }, k)) }) : u.length === 0 && !b ? a.length === 0 ? /* @__PURE__ */ n(Pr, { label: m("party.empty") }) : null : /* @__PURE__ */ g("div", { className: "mds-party-rows", role: "listbox", "aria-label": e, children: [
      b ? /* @__PURE__ */ n(
        Zr,
        {
          name: p,
          role: r,
          onPick: () => s({ value: p, label: p })
        }
      ) : null,
      u.map((k) => /* @__PURE__ */ n(
        Tr,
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
function Tr({
  party: e,
  selected: t,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = H({ onPress: a }), s = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n("div", { className: s, role: "option", "aria-selected": t, children: /* @__PURE__ */ n(
    wt,
    {
      label: e.label,
      caption: e.caption,
      leading: e.label,
      value: e.debt !== void 0 ? /* @__PURE__ */ n(Oe, { value: e.debt, debt: "forYou" }) : void 0,
      trailing: t ? /* @__PURE__ */ n(oe, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...i
    }
  ) });
}
function Zr({
  name: e,
  role: t,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = H({ onPress: a }), s = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), o = t === "supplier" ? "party.roleSupplier" : t === "party" ? "party.roleParty" : "party.roleClient", d = m("party.add", { name: e, role: m(o) }), c = m("party.srAdd", { name: e, role: m(o) });
  return /* @__PURE__ */ g(
    "button",
    {
      type: "button",
      className: s,
      "aria-label": c,
      ...i,
      children: [
        /* @__PURE__ */ n("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ n(ut, { size: 20 }) }),
        /* @__PURE__ */ n("span", { className: "mds-party-add-text mds-type-body-strong", children: d })
      ]
    }
  );
}
const Es = [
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
function Os({
  label: e,
  items: t,
  value: a,
  direction: r = "out",
  onChange: i,
  disabled: s = !1,
  state: o = "idle",
  className: d,
  id: c,
  style: l,
  ref: h,
  ...u
}) {
  const [f, p] = A(!1), b = [
    "mds-fund-picker",
    o === "error" ? "mds-fund-picker--error" : "",
    s ? "mds-fund-picker--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("div", { ref: h, id: c, style: l, className: b, "data-count": t.length, ...u, children: [
    t.length === 1 ? /* @__PURE__ */ n(jr, { fund: t[0], direction: r, disabled: s, onOpen: () => p(!0) }) : t.length <= 4 ? /* @__PURE__ */ n(
      $r,
      {
        label: e,
        items: t,
        value: a,
        disabled: s,
        onChange: i
      }
    ) : /* @__PURE__ */ n(K, { children: /* @__PURE__ */ n(
      Ir,
      {
        label: e,
        fund: t.find((k) => k.value === a),
        disabled: s,
        onOpen: () => p(!0)
      }
    ) }),
    o === "error" && t.length > 1 && a === void 0 ? /* @__PURE__ */ n("span", { className: "mds-fund-picker-error mds-type-caption", children: m("fund.choose") }) : null,
    f ? /* @__PURE__ */ n(
      Fr,
      {
        label: e,
        items: t,
        value: a,
        onPick: (k) => {
          i?.(k), p(!1);
        },
        onDismiss: () => p(!1)
      }
    ) : null
  ] });
}
function jr({
  fund: e,
  direction: t,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = H({ onPress: r, disabled: a }), o = [
    "mds-fund-single",
    i ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("button", { type: "button", className: o, disabled: a, ...s, children: [
    /* @__PURE__ */ n("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: e.leading }),
    /* @__PURE__ */ n("span", { className: "mds-fund-single-prefix mds-type-label", children: m(t === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ n("span", { className: "mds-fund-single-name mds-type-body-strong", children: e.label })
  ] });
}
function $r({
  label: e,
  items: t,
  value: a,
  disabled: r,
  onChange: i
}) {
  const { hidden: s } = te();
  return /* @__PURE__ */ g("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ n("span", { className: "mds-fund-chips-label mds-type-label", children: e }),
    /* @__PURE__ */ n("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": e, children: t.map((o) => /* @__PURE__ */ n(
      Vr,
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
function Vr({
  fund: e,
  selected: t,
  hidden: a,
  disabled: r,
  onChange: i
}) {
  const { isPressed: s, pressProps: o } = H({ onPress: i, disabled: r || e.disabled }), d = [
    "mds-filter-chip",
    "mds-fund-chip",
    t ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let c = e.label;
  if (e.balance !== void 0) {
    const l = be(e.balance, { hidden: a, texts: z() });
    c = m("fund.srChip", { name: c, balance: l.aria });
  }
  return e.disabled && (c = m("fund.srChipDisabled", { name: c })), /* @__PURE__ */ g(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": t,
      "aria-label": c,
      disabled: r || e.disabled,
      "data-ds-exempt": "",
      ...o,
      children: [
        /* @__PURE__ */ n("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: e.leading }),
        /* @__PURE__ */ n("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: e.label }),
        e.balance !== void 0 ? /* @__PURE__ */ n("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ n(Oe, { value: e.balance }) }) : null
      ]
    }
  );
}
function Ir({
  label: e,
  fund: t,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = H({ onPress: r, disabled: a }), o = [
    "mds-text-field-input",
    "mds-picker-field-box",
    i ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ n("span", { className: "mds-fund-field-label mds-type-label", children: e }),
    /* @__PURE__ */ n("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ n("button", { type: "button", className: o, "aria-label": e, disabled: a, ...s, children: t ? /* @__PURE__ */ g(K, { children: [
      /* @__PURE__ */ n("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: t.leading }),
      /* @__PURE__ */ n("span", { className: "mds-fund-field-name mds-type-body", children: t.label })
    ] }) : /* @__PURE__ */ n("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function Fr({
  label: e,
  items: t,
  value: a,
  onPick: r,
  onDismiss: i
}) {
  return /* @__PURE__ */ n(ne, { label: e, onDismiss: i, children: /* @__PURE__ */ n("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": e, children: t.map((s) => {
    const o = s.disabled;
    return /* @__PURE__ */ n(
      wt,
      {
        label: s.label,
        leading: s.leading,
        value: s.balance !== void 0 ? /* @__PURE__ */ n(Oe, { value: s.balance }) : void 0,
        trailing: s.value === a ? /* @__PURE__ */ n(oe, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: o,
        onPress: o ? void 0 : () => r(s.value)
      },
      s.value
    );
  }) }) });
}
const Rs = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function Nt({
  label: e,
  caption: t,
  value: a,
  onPress: r,
  onDismiss: i,
  className: s,
  id: o,
  style: d,
  ref: c,
  ...l
}) {
  const h = V(null);
  return R(() => {
    h.current?.focus();
  }, []), /* @__PURE__ */ n(
    "div",
    {
      ref: c,
      id: o,
      style: d,
      className: ["mds-confirm-sheet", s].filter(Boolean).join(" "),
      ...l,
      children: /* @__PURE__ */ g(
        ne,
        {
          label: e,
          onDismiss: i,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ g("div", { className: "mds-confirm-sheet-head", children: [
              /* @__PURE__ */ n("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ n(Yn, {}) }),
              /* @__PURE__ */ n("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: e }),
              /* @__PURE__ */ n("p", { className: "mds-confirm-sheet-sentence", children: t })
            ] }),
            /* @__PURE__ */ g("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ n(
                se,
                {
                  ref: h,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: i,
                  children: m("button.back")
                }
              ),
              /* @__PURE__ */ n(se, { variant: "danger", className: "mds-confirm-sheet-confirm", onPress: r, children: a })
            ] })
          ]
        }
      )
    }
  );
}
const zs = [
  "default",
  "focused",
  "pressed"
], Dr = {
  done: mt,
  waiting: Nn,
  problem: Ee,
  info: Sn
}, Lr = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function Er({
  tone: e,
  label: t,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...o
}) {
  const d = e === "neutral" ? null : Dr[e], c = ["mds-status-badge", `mds-status-badge--${e}`, a].filter(Boolean).join(" ");
  return /* @__PURE__ */ n("span", { ref: s, id: r, style: i, className: c, ...o, children: /* @__PURE__ */ g("span", { className: "mds-status-badge-content", children: [
    d ? /* @__PURE__ */ n(d, { size: 14 }) : null,
    /* @__PURE__ */ n("span", { className: "mds-status-badge-label", children: t ?? m(Lr[e]) })
  ] }, e) });
}
const Ys = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel"
], Or = 5 * 1024 * 1024, Rr = "image/jpeg,image/png,image/webp", zr = ["image/jpeg", "image/png", "image/webp"], Yr = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function _s({
  label: e,
  items: t,
  max: a = 6,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: o,
  id: d,
  style: c,
  ref: l,
  ...h
}) {
  const [u, f] = A([]), [p, b] = A(void 0), [k, x] = A(void 0), [v, y] = A(void 0), w = V(null), C = ["mds-photo-uploader", i ? "mds-photo-uploader--disabled" : "", o].filter(Boolean).join(" "), M = V(""), [P, I] = A(""), T = (N) => {
    if (!N || N.length === 0) return;
    const $ = [], D = [];
    for (const L of Array.from(N)) {
      if (L.size > Or) {
        $.includes("photo.tooBig") || $.push("photo.tooBig");
        continue;
      }
      if (!zr.includes(L.type)) {
        $.includes("photo.badType") || $.push("photo.badType");
        continue;
      }
      if (t.length + D.length >= a) {
        $.includes("photo.tooMany") || $.push("photo.tooMany");
        continue;
      }
      D.push({ value: `${L.name}-${L.size}`, url: URL.createObjectURL(L), state: "uploading" });
    }
    D.length > 0 ? (f($.filter((L) => L !== "photo.tooMany" || D.length === 0)), M.current = m("photo.srUploading"), I(M.current), r?.([...t, ...D]), $.length > 0 && f($)) : f($);
  }, j = (N, $) => {
    const D = t.findIndex((Z) => Z.value === N), L = D + $;
    if (D < 0 || L < 0 || L >= t.length) return t;
    const S = [...t];
    return [S[D], S[L]] = [S[L], S[D]], S;
  }, B = t.find((N) => N.value === p);
  return /* @__PURE__ */ g("div", { ref: l, id: d, style: c, className: C, ...h, children: [
    /* @__PURE__ */ g("div", { className: "mds-photo-grid", role: "list", "aria-label": e, children: [
      t.length < a ? /* @__PURE__ */ n(
        _r,
        {
          disabled: i,
          onOpen: () => w.current?.click()
        }
      ) : null,
      t.map((N, $) => /* @__PURE__ */ n(
        qr,
        {
          item: N,
          index: $,
          total: t.length,
          disabled: i,
          dragging: v === N.value,
          onMenu: () => b(N.value),
          onRetry: () => r?.(
            t.map((D) => D.value === N.value ? { ...D, state: "uploading" } : D)
          ),
          onDragStart: () => y(N.value),
          onDragOver: (D) => {
            if (D !== N.value) {
              const L = t.findIndex((Z) => Z.value === N.value), S = t.findIndex((Z) => Z.value === D);
              if (L >= 0 && S >= 0) {
                const Z = [...t];
                [Z[L], Z[S]] = [Z[S], Z[L]], r?.(Z);
              }
            }
          },
          onDragEnd: () => y(void 0)
        },
        N.value
      ))
    ] }),
    u.length > 0 ? /* @__PURE__ */ n("div", { className: "mds-photo-rejections", children: u.map((N) => /* @__PURE__ */ n("span", { className: "mds-photo-rejection mds-type-caption", children: m(Yr[N]) }, N)) }) : null,
    s === "error" && t.length === 0 ? /* @__PURE__ */ n("span", { className: "mds-photo-error mds-type-caption", children: m("photo.needOne") }) : null,
    /* @__PURE__ */ n("span", { className: "mds-visually-hidden", "aria-live": "polite", children: P }),
    /* @__PURE__ */ n(
      "input",
      {
        ref: w,
        type: "file",
        accept: Rr,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: i,
        onChange: (N) => {
          T(N.target.files), N.target.value = "";
        }
      }
    ),
    B ? /* @__PURE__ */ n(ne, { label: e, onDismiss: () => b(void 0), children: /* @__PURE__ */ g("div", { className: "mds-photo-menu", role: "menu", "aria-label": e, children: [
      Ze(B, t) > 0 ? /* @__PURE__ */ n(ge, { label: m("photo.makeCover"), onPress: () => {
        r?.([B, ...t.filter((N) => N.value !== B.value)]), b(void 0);
      } }) : null,
      Ze(B, t) > 0 ? /* @__PURE__ */ n(ge, { label: m("photo.moveEarlier"), onPress: () => {
        r?.(j(B.value, -1)), b(void 0);
      } }) : null,
      Ze(B, t) < t.length - 1 ? /* @__PURE__ */ n(ge, { label: m("photo.moveLater"), onPress: () => {
        r?.(j(B.value, 1)), b(void 0);
      } }) : null,
      /* @__PURE__ */ n(ge, { label: m("photo.delete"), danger: !0, onPress: () => {
        x(B.value), b(void 0);
      } })
    ] }) }) : null,
    k ? /* @__PURE__ */ n(
      Nt,
      {
        label: m("photo.confirmTitle"),
        caption: m("photo.confirmCaption"),
        value: m("photo.delete"),
        onPress: () => {
          r?.(t.filter((N) => N.value !== k)), x(void 0);
        },
        onDismiss: () => x(void 0)
      }
    ) : null
  ] });
}
function Ze(e, t) {
  return t.findIndex((a) => a.value === e.value);
}
function _r({ disabled: e, onOpen: t }) {
  const { isPressed: a, pressProps: r } = H({ onPress: t, disabled: e }), i = [
    "mds-photo-tile",
    "mds-photo-add",
    a ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "button",
    {
      type: "button",
      className: i,
      "aria-label": m("photo.add"),
      disabled: e,
      "data-ds-check": "photo-uploader",
      ...r,
      children: [
        /* @__PURE__ */ n(ua, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ n("span", { className: "mds-photo-add-label mds-type-caption-strong", children: m("photo.add") })
      ]
    }
  );
}
function qr({
  item: e,
  index: t,
  total: a,
  disabled: r,
  dragging: i,
  onMenu: s,
  onRetry: o,
  onDragStart: d,
  onDragOver: c,
  onDragEnd: l
}) {
  const h = t === 0, u = e.state === "uploading", f = e.state === "failed", p = h ? m("photo.srTileCover", { index: t + 1, total: a, cover: m("photo.cover") }) : m("photo.srTile", { index: t + 1, total: a }), { pressProps: b } = H({
    onPress: () => {
    },
    onLongPress: d,
    disabled: r || u
  }), k = [
    "mds-photo-tile",
    "mds-photo-photo",
    u ? "mds-photo-photo--uploading" : "",
    f ? "mds-photo-photo--failed" : "",
    i ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return R(() => {
    if (f) {
      const x = document.createElement("span");
      x.className = "mds-visually-hidden", x.setAttribute("role", "alert"), x.textContent = m("photo.srFailed"), document.body.appendChild(x);
      const v = window.setTimeout(() => x.remove(), 100);
      return () => {
        window.clearTimeout(v), x.remove();
      };
    }
  }, [f]), /* @__PURE__ */ g(
    "div",
    {
      className: k,
      role: "listitem",
      "aria-label": f ? m("photo.srTileFailed", { name: p }) : p,
      onPointerOver: i ? (x) => {
        const v = x.currentTarget.dataset.photo;
        v && c(v);
      } : void 0,
      "data-photo": e.value,
      children: [
        /* @__PURE__ */ n("div", { className: "mds-photo-frame", ...i ? {} : b, onPointerUp: i ? l : void 0, children: e.url ? /* @__PURE__ */ n("img", { src: e.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ n("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        h ? /* @__PURE__ */ n("span", { className: "mds-photo-cover", children: /* @__PURE__ */ n(Er, { tone: "neutral", label: m("photo.cover") }) }) : null,
        !u && !f ? /* @__PURE__ */ n("span", { className: "mds-photo-more", children: /* @__PURE__ */ n(W, { label: m("photo.more"), onPress: s, disabled: r, children: /* @__PURE__ */ n("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ n(Dn, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        f ? /* @__PURE__ */ n("span", { className: "mds-photo-retry", children: /* @__PURE__ */ n(W, { label: m("photo.retry"), onPress: o, disabled: r, children: /* @__PURE__ */ n("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ n(Cn, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function ge({ label: e, danger: t, onPress: a }) {
  const { isPressed: r, pressProps: i } = H({ onPress: a }), s = [
    "mds-photo-menu-row",
    t ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n("button", { type: "button", role: "menuitem", className: s, ...i, children: /* @__PURE__ */ n("span", { className: "mds-photo-menu-label mds-type-body-strong", children: e }) });
}
const qs = [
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
], nt = 60, Gr = 50, Ur = [0.4, 0.7, 1, 0.6, 0.35];
function Gs({
  value: e,
  state: t = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: i = !1,
  supported: s = !0,
  className: o,
  id: d,
  style: c,
  ref: l,
  ...h
}) {
  const [u, f] = A(!1), [p, b] = A(0), [k, x] = A(!0), [v, y] = A(void 0), w = V(null), C = ["mds-voice-input", r ? "mds-voice-input--disabled" : "", o].filter(Boolean).join(" "), [M, P] = A("");
  R(() => {
    if (!u) return;
    const N = window.setInterval(() => {
      b(($) => $ + 1 >= nt ? (f(!1), y(m("voice.endedAtMinute")), P(m("voice.endedAtMinute")), nt) : $ + 1);
    }, 1e3);
    return () => window.clearInterval(N);
  }, [u]), R(() => {
    !u && p > 0 && w.current?.focus();
  }, [u, p]);
  const I = () => {
    b(0), x(!0), y(void 0), f(!0), P(m("voice.started"));
  }, T = () => {
    f(!1), (e === void 0 || e === "") && x(!1), P(m("voice.ended"));
  }, j = `${Math.floor(p / 60)}:${String(p % 60).padStart(2, "0")}`, B = p >= Gr;
  return /* @__PURE__ */ g("div", { ref: l, id: d, style: c, className: C, ...h, children: [
    u ? /* @__PURE__ */ g("div", { className: "mds-voice-bar", role: "status", "aria-label": m("voice.recording"), children: [
      /* @__PURE__ */ n("span", { className: "mds-voice-wave", "aria-hidden": "true", children: Ur.map((N, $) => /* @__PURE__ */ n("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": N }, $)) }),
      /* @__PURE__ */ n("span", { className: "mds-voice-live mds-type-body", children: m("voice.recordingWord") }),
      /* @__PURE__ */ g("span", { className: B ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        j,
        B ? ` ${m("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ n(W, { label: m("voice.stop"), onPress: T, children: /* @__PURE__ */ n(ga, { size: 24 }) })
    ] }) : /* @__PURE__ */ g("div", { className: "mds-voice-row", children: [
      s ? /* @__PURE__ */ n(W, { label: m("voice.start"), onPress: I, disabled: r || t === "loading", children: /* @__PURE__ */ n(pa, { size: 24 }) }) : null,
      e !== void 0 || !k || p > 0 ? /* @__PURE__ */ g("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ n(
          Ia,
          {
            label: m("voice.review"),
            value: e ?? "",
            onChange: a,
            disabled: r,
            ref: w
          }
        ),
        /* @__PURE__ */ n(se, { variant: "primary", onPress: () => {
        }, disabled: e === void 0 || e === "", children: m("voice.send") })
      ] }) : null
    ] }),
    k ? null : /* @__PURE__ */ n("span", { className: "mds-voice-note mds-type-caption", children: m("voice.heardNothing") }),
    v ? /* @__PURE__ */ n("span", { className: "mds-voice-note mds-type-caption", children: v }) : null,
    i ? /* @__PURE__ */ n("span", { className: "mds-voice-note mds-type-caption", children: m("voice.permission") }) : null,
    /* @__PURE__ */ n("span", { className: "mds-visually-hidden", "aria-live": "polite", children: M })
  ] });
}
const Us = [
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
], at = he("quality.slide-confirm-ratio"), Wr = he("motion.hold-confirm.ms"), Qr = he("motion.press-cancel-px");
function Kr() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const Xr = { max: 0, direction: "rtl" };
function Ws({
  label: e,
  onChange: t,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...c
}) {
  const l = V(null), h = V(null), [u, f] = A(0), [p, b] = A(!1), [k, x] = A(!1), [v, y] = A(!1), [w, C] = A(Xr), [M, P] = A(!1), I = V({ x: 0, moved: !1 }), T = V(void 0), j = Y(() => {
    const F = l.current?.getBoundingClientRect(), Q = h.current?.getBoundingClientRect();
    if (!F || !Q || F.width <= Q.width) return w;
    const J = {
      max: F.width - Q.width,
      direction: window.getComputedStyle(l.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (J.max !== w.max || J.direction !== w.direction) && C(J), J;
  }, [w]);
  je(() => {
    j();
  }), je(() => {
    if (typeof ResizeObserver > "u") return;
    const F = new ResizeObserver(() => j());
    return l.current && F.observe(l.current), () => F.disconnect();
  }, [j]);
  const B = r !== "idle", [N, $] = A(B);
  N !== B && ($(B), B || (f(0), P(!1))), R(
    () => () => window.clearTimeout(T.current),
    []
  );
  const D = () => {
    window.clearTimeout(T.current), x(!1), y(!1), P(!0), I.current.moved = !0;
    const F = j();
    f(F.max), t?.();
  }, L = () => {
    x(!0), T.current = window.setTimeout(() => {
      D();
    }, Wr);
  }, S = () => {
    window.clearTimeout(T.current), x(!1);
  }, Z = (F) => {
    a || r !== "idle" || (j(), I.current = { x: F.clientX, moved: !1 }, P(!1), b(!0), F.currentTarget.setPointerCapture?.(F.pointerId), L());
  }, _ = (F) => {
    if (!p) return;
    const Q = F.clientX - I.current.x;
    Math.abs(Q) > Qr && (I.current.moved = !0, S());
    const J = w.direction === "rtl" ? -Q : Q, Bt = Math.min(Math.max(J, 0), w.max);
    f(Bt);
  }, de = (F, Q) => {
    if (!p || (F.currentTarget.releasePointerCapture?.(F.pointerId), b(!1), S(), M)) return;
    const J = w.max > 0 ? u / w.max : 0;
    Q && J >= at ? (f(w.max), D()) : (Q || (I.current.moved = !1), f(0));
  }, ae = () => {
    if (I.current.moved) {
      I.current.moved = !1;
      return;
    }
    a || r !== "idle" || p || M || (S(), y(!0));
  }, Pe = (F) => {
    l.current = F, typeof d == "function" ? d(F) : d && (d.current = F);
  }, Ye = B || M ? w.max : u, _e = w.max > 0 ? Ye / w.max : 0, St = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    p ? "mds-slide-confirm--dragging" : "",
    k ? "mds-slide-confirm--holding" : "",
    !B && !M && _e >= at && w.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    i
  ].filter(Boolean).join(" "), Ht = {
    transform: `translateX(${(w.direction === "rtl" ? -1 : 1) * Ye}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: p || Kr() ? "none" : "transform var(--mds-motion-standard-ms) var(--mds-motion-standard-ease)"
  };
  return /* @__PURE__ */ g(K, { children: [
    /* @__PURE__ */ g(
      "button",
      {
        ref: Pe,
        type: "button",
        id: s,
        style: o,
        className: St,
        disabled: a,
        "aria-disabled": B || void 0,
        "aria-busy": r === "loading" || void 0,
        "aria-label": m("slide.srName", { label: e }),
        onClick: ae,
        ...c,
        children: [
          /* @__PURE__ */ n(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - _e, 0)) },
              children: e
            }
          ),
          /* @__PURE__ */ g(
            "span",
            {
              ref: h,
              className: "mds-slide-confirm-handle",
              style: Ht,
              onPointerDown: Z,
              onPointerMove: _,
              onPointerUp: (F) => de(F, !0),
              onPointerCancel: (F) => de(F, !1),
              children: [
                k ? /* @__PURE__ */ n("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ n("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                r === "loading" ? /* @__PURE__ */ n("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : r === "done" ? /* @__PURE__ */ n("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ n(oe, { size: 24 }) }) : /* @__PURE__ */ n(Le, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    v ? /* @__PURE__ */ n(
      Nt,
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
const Qs = [
  "default",
  "idle",
  "dragging",
  "past-confirm-ratio",
  "hold-filling",
  "loading",
  "done",
  "disabled"
];
function Ks({
  label: e,
  caption: t,
  value: a,
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: o = !1,
  optional: d = !1,
  className: c,
  id: l,
  style: h,
  ref: u,
  ...f
}) {
  const p = [
    "mds-field",
    "mds-text-field",
    s === "error" ? "mds-text-field--error" : "",
    o ? "mds-text-field--disabled mds-field--disabled" : "",
    c
  ].filter(Boolean).join(" "), b = l ? `${l}-input` : void 0;
  return /* @__PURE__ */ g("span", { ref: u, id: l, style: h, className: p, ...f, children: [
    /* @__PURE__ */ g("label", { className: "mds-text-field-label mds-type-label", htmlFor: b, children: [
      e,
      d ? /* @__PURE__ */ n("span", { className: "mds-text-field-optional mds-type-caption", children: m("field.optional") }) : null
    ] }),
    /* @__PURE__ */ n(
      "input",
      {
        id: b,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: o,
        placeholder: i,
        "aria-label": l ? void 0 : e,
        "aria-invalid": s === "error" || void 0,
        onChange: (k) => r?.(k.target.value)
      }
    ),
    t ? /* @__PURE__ */ g("span", { className: s === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      s === "error" ? /* @__PURE__ */ n(Ee, { size: 14 }) : null,
      t
    ] }) : null
  ] });
}
const Xs = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function Js({
  leading: e,
  value: t,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: o,
  style: d,
  ref: c,
  ...l
}) {
  const h = (u) => {
    const f = t.includes(u) ? t.filter((p) => p !== u) : [...t, u];
    a(f);
  };
  return /* @__PURE__ */ n(
    "div",
    {
      ref: c,
      id: o,
      style: d,
      className: ["mds-filter-chips", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      ...l,
      children: e.map((u) => /* @__PURE__ */ n(
        Jr,
        {
          chip: u,
          selected: t.includes(u.value),
          disabled: r || u.disabled === !0,
          onToggle: h
        },
        u.value
      ))
    }
  );
}
function Jr({
  chip: e,
  selected: t,
  disabled: a,
  onToggle: r
}) {
  const { isPressed: i, pressProps: s } = H({ onPress: () => r(e.value), disabled: a }), o = [
    "mds-filter-chip",
    t ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "button",
    {
      type: "button",
      className: o,
      "aria-pressed": t === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        t ? /* @__PURE__ */ n(oe, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ n("span", { className: "mds-filter-chip-label", children: e.label })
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
  "manyChips"
];
function to({
  children: e,
  label: t,
  trailing: a,
  density: r = "regular",
  className: i,
  id: s,
  style: o,
  ref: d,
  ...c
}) {
  const l = [
    "mds-surface",
    r === "list" ? "mds-surface--list" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("div", { ref: d, id: s, style: o, className: l, ...c, children: [
    t || a ? /* @__PURE__ */ g("div", { className: "mds-surface-header", children: [
      t ? /* @__PURE__ */ n("h3", { className: "mds-surface-title", children: t }) : null,
      a ? /* @__PURE__ */ n("div", { className: "mds-surface-action", children: a }) : null
    ] }) : null,
    e
  ] });
}
const no = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list"
];
function ao({ children: e, className: t, id: a, style: r, ref: i, ...s }) {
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
const ro = [
  "default",
  "inSurface"
];
function io({
  label: e,
  caption: t,
  onPress: a,
  children: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...c
}) {
  const l = r == null, { isPressed: h, pressProps: u } = H({ onPress: () => a?.(), disabled: l }), f = !l && a !== void 0, p = ["mds-section", i].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("section", { ref: d, id: s, style: o, className: p, ...c, children: [
    /* @__PURE__ */ g("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ n("h2", { className: "mds-section-title mds-type-title-section", children: e }),
      t !== void 0 ? /* @__PURE__ */ n("span", { className: "mds-section-count", children: t }) : null,
      f ? /* @__PURE__ */ g(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", h ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...u,
          children: [
            /* @__PURE__ */ n("span", { className: "mds-section-see-all-label", children: m("button.all") }),
            /* @__PURE__ */ n(Le, { size: 16, className: "mds-section-see-all-icon" })
          ]
        }
      ) : null
    ] }),
    r
  ] });
}
const so = [
  "default",
  "withCount",
  "withSeeAll",
  "empty"
], ye = 80, At = ee.size["dot-signal"] / 2, ei = ee.border["signal-line"], le = At + ei / 2;
function ti(e, t) {
  const a = e.length, r = Math.min(...e), s = Math.max(...e) - r, o = (l) => a === 1 ? ye - le : le + l / (a - 1) * (ye - 2 * le), d = (l) => s === 0 ? t / 2 : le + (1 - (l - r) / s) * (t - 2 * le);
  return { points: e.map((l, h) => `${o(h).toFixed(2)},${d(l).toFixed(2)}`).join(" "), endX: o(a - 1), endY: d(e[a - 1]) };
}
function Pt({
  values: e,
  lineClassName: t,
  dotClassName: a,
  hidden: r = !1,
  height: i,
  fullWidth: s = !1
}) {
  const o = i ?? ee.size["sparkline-height"], d = !r && e.length >= 1 ? ti(e, o) : null;
  return /* @__PURE__ */ g(
    "svg",
    {
      viewBox: `0 0 ${ye} ${o}`,
      width: s ? "100%" : ye,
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
              strokeWidth: ee.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ n("circle", { className: a, cx: d.endX, cy: d.endY, r: At }) : null
      ]
    }
  );
}
function oo({
  leading: e,
  label: t,
  state: a = !1,
  caption: r,
  value: i,
  trailing: s,
  draft: o,
  tone: d = "start",
  onPress: c,
  disabled: l = !1,
  className: h,
  id: u,
  style: f,
  ref: p,
  ...b
}) {
  const { isPressed: k, pressProps: x } = H({ onPress: () => c?.(), disabled: l }), { hidden: v } = te(), y = o !== void 0, w = i != null && typeof i != "string", C = i === void 0 ? z().missingGlyph : w ? i : v && y ? z().hiddenGlyph : i, M = [
    "mds-tile",
    `mds-tile--${d}`,
    k ? "mds-tile--pressed" : "",
    l ? "mds-tile--disabled" : "",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "button",
    {
      ref: p,
      id: u,
      style: f,
      type: "button",
      className: M,
      disabled: l,
      "data-ds-exempt": l ? void 0 : "",
      ...x,
      ...b,
      children: [
        /* @__PURE__ */ g("span", { className: "mds-tile-header", children: [
          e ? /* @__PURE__ */ n("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: e }) : null,
          /* @__PURE__ */ n("span", { className: "mds-tile-header-label mds-type-label", children: t }),
          a ? /* @__PURE__ */ n("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ g("span", { className: "mds-tile-content", children: [
          o ? /* @__PURE__ */ n("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ n(
            Pt,
            {
              values: o,
              hidden: v,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          /* @__PURE__ */ n("span", { className: "mds-tile-value", children: w ? C : /* @__PURE__ */ n("bdi", { dir: "ltr", children: C }) }),
          s ? /* @__PURE__ */ n("span", { className: "mds-tile-line mds-type-caption", children: s }) : null
        ] })
      ]
    }
  );
}
const lo = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function ni(e) {
  const t = e.indexOf(".");
  return t === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, t), cents: e.slice(t) };
}
function ai({ value: e }) {
  const { hidden: t } = te(), r = e === void 0 ? z().missingGlyph : t ? z().hiddenGlyph : null, { whole: i, cents: s } = ni(e ?? z().missingGlyph), d = (e ?? "").length > 9 ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero";
  return /* @__PURE__ */ n("span", { className: `mds-hero-value ${d}`, children: /* @__PURE__ */ n("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ n("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ g(K, { children: [
    /* @__PURE__ */ n("span", { className: "mds-hero-value-whole", children: i }),
    s ? /* @__PURE__ */ n("span", { className: "mds-hero-value-cents", children: s }) : null
  ] }) }) });
}
function ri({ values: e }) {
  const { hidden: t } = te();
  return /* @__PURE__ */ n("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ n(
    Pt,
    {
      values: e,
      hidden: t,
      height: ee.size["hero-sparkline-height"],
      fullWidth: !0,
      lineClassName: "mds-hero-sparkline-line",
      dotClassName: "mds-hero-sparkline-dot"
    }
  ) });
}
function co({
  label: e,
  value: t,
  trailing: a,
  direction: r,
  debt: i,
  draft: s,
  onDismiss: o,
  onChange: d,
  className: c,
  id: l,
  style: h,
  ref: u,
  ...f
}) {
  const { isPressed: p, pressProps: b } = H({ onPress: () => o?.() }), { hidden: k } = te(), x = k && t !== void 0, v = ["mds-hero-surface", c].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("section", { ref: u, id: l, style: h, className: v, ...f, children: [
    /* @__PURE__ */ g("header", { className: "mds-hero-header", children: [
      /* @__PURE__ */ n("span", { className: "mds-hero-label", children: e }),
      /* @__PURE__ */ n(ja, { className: "mds-hero-toggle", onChange: d })
    ] }),
    /* @__PURE__ */ g("p", { className: "mds-hero-amount", children: [
      /* @__PURE__ */ g("span", { className: "mds-hero-visual", "aria-hidden": x || void 0, children: [
        /* @__PURE__ */ n(ai, { value: t }),
        a && t !== void 0 ? /* @__PURE__ */ n("span", { className: "mds-hero-unit", children: a }) : null
      ] }, x ? "hidden" : "shown"),
      x ? /* @__PURE__ */ n("span", { className: "mds-visually-hidden", children: z().hidden }) : null
    ] }),
    r || i ? (
      /* 1.7 ت2.3: ONE line — the diff, then « · », then the source link
          at the line's end (they used to be two stacked lines with the
          source under the sparkline). */
      /* @__PURE__ */ g("p", { className: "mds-hero-line", children: [
        r ? /* @__PURE__ */ n("span", { className: "mds-hero-diff", children: r }) : null,
        r && i ? /* @__PURE__ */ n("span", { className: "mds-hero-line-sep", "aria-hidden": "true", children: "·" }) : null,
        i ? /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: ["mds-hero-source", p ? "mds-hero-source--pressed" : ""].filter(Boolean).join(" "),
            "data-ds-exempt": "",
            ...b,
            children: i
          }
        ) : null
      ] })
    ) : null,
    s ? /* @__PURE__ */ n(ri, { values: s }) : null
  ] });
}
const mo = [
  "default",
  "withCents",
  "missing",
  "longNumber",
  "noDiff",
  "withSparkline"
];
function uo({
  leading: e,
  tone: t,
  label: a,
  caption: r,
  value: i,
  state: s,
  href: o,
  children: d,
  onPress: c,
  disabled: l = !1,
  className: h,
  id: u,
  style: f,
  ref: p,
  ...b
}) {
  const { isPressed: k, pressProps: x } = H({ onPress: () => c?.(), disabled: l }), v = c !== void 0 || o !== void 0, y = d != null, w = o ? "a" : v ? "button" : "div", C = [
    "mds-object-card",
    k ? "mds-object-card--pressed" : "",
    l ? "mds-object-card--disabled" : "",
    y ? "mds-object-card--with-action" : "",
    v ? "" : "mds-object-card--passive",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("div", { ref: p, id: u, style: f, className: ["mds-object-card-wrap", l ? "mds-object-card-wrap--disabled" : "", h].filter(Boolean).join(" "), ...b, children: [
    /* @__PURE__ */ g(
      w,
      {
        className: C,
        href: o,
        type: w === "button" ? "button" : void 0,
        disabled: w === "button" ? l : void 0,
        ...v ? x : {},
        children: [
          /* @__PURE__ */ g("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ n(Ae, { size: "lg", tone: t, value: typeof e == "string" ? e : a, children: typeof e == "string" ? void 0 : e }),
            s ? /* @__PURE__ */ n("span", { className: "mds-object-card-state", children: s }) : null
          ] }),
          /* @__PURE__ */ g("span", { className: "mds-object-card-body", children: [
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
const ho = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function ii(e) {
  const t = e.indexOf(".");
  return t === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, t), cents: e.slice(t) };
}
function si({
  label: e,
  size: t = "lg",
  value: a,
  trailing: r,
  direction: i,
  debt: s,
  onDismiss: o,
  loading: d = !1,
  className: c,
  id: l,
  style: h,
  ref: u,
  ...f
}) {
  const { isPressed: p, pressProps: b } = H({ onPress: () => o?.() }), { hidden: k } = te(), x = k && a !== void 0 && a !== null && !d, { whole: v, cents: y } = ii(x ? "—" : a ?? "—"), w = ["mds-metric", c].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("div", { ref: u, id: l, style: h, className: w, ...f, children: [
    /* @__PURE__ */ n("span", { className: "mds-metric-label mds-type-label", children: e }),
    /* @__PURE__ */ n("p", { className: "mds-metric-amount", children: d ? /* @__PURE__ */ n("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : x ? /* @__PURE__ */ g(K, { children: [
      /* @__PURE__ */ g(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero mds-metric-value--hidden",
            t === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          "data-ds-check": "amount-hidden",
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ n("bdi", { dir: "ltr", children: /* @__PURE__ */ n("span", { className: "mds-metric-value-whole", children: z().hiddenGlyph }) }),
            r ? /* @__PURE__ */ n("span", { className: "mds-metric-unit", children: r }) : null
          ]
        }
      ),
      /* @__PURE__ */ n("span", { className: "mds-visually-hidden", children: z().hidden })
    ] }) : /* @__PURE__ */ g(K, { children: [
      /* @__PURE__ */ n(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            t === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          children: /* @__PURE__ */ g("bdi", { dir: "ltr", children: [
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
        className: ["mds-metric-source", p ? "mds-metric-source--pressed" : ""].filter(Boolean).join(" "),
        "data-ds-exempt": "",
        ...b,
        children: s
      }
    ) : null
  ] });
}
const po = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function fo({ size: e, ...t }) {
  return /* @__PURE__ */ n(si, { ...t, size: "sm", className: ["mds-metric-small", t.className].filter(Boolean).join(" ") });
}
const go = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function bo({
  selected: e = !1,
  onPress: t,
  onLongPress: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const { isPressed: c, pressProps: l } = H({ onPress: t, onLongPress: a }), h = m(e ? "sr.askUnread" : "sr.ask"), u = ["mds-ask-button", c ? "mds-ask-button--pressed" : "", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "button",
    {
      ref: o,
      id: i,
      style: s,
      type: "button",
      className: u,
      "aria-label": h,
      ...d,
      ...l,
      children: [
        /* @__PURE__ */ n(Ut, { size: 28 }),
        e ? /* @__PURE__ */ n("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const ko = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "longPressRecording"
];
function xo({
  value: e = 0,
  label: t,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const { isPressed: c, pressProps: l } = H({ onPress: a }), h = st(e, it.unread), u = t ?? (e > 0 ? m("sr.notificationsCount", { counted: h }) : m("sr.notifications")), f = [
    "mds-notifications-button",
    c ? "mds-notifications-button--pressed" : "",
    e > 0 ? "mds-notifications-button--unread" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "button",
    {
      ref: o,
      id: i,
      style: s,
      type: "button",
      className: f,
      "aria-label": u,
      ...d,
      ...l,
      children: [
        /* @__PURE__ */ n(tn, {}),
        e > 0 ? /* @__PURE__ */ n("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const vo = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
];
function yo({
  label: e,
  caption: t,
  locked: a = !1,
  onPress: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...c
}) {
  const { isPressed: l, pressProps: h } = H({ onPress: r }), u = [
    "mds-project-switcher",
    l ? "mds-project-switcher--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "button",
    {
      ref: d,
      id: s,
      style: o,
      type: "button",
      className: u,
      ...c,
      ...h,
      children: [
        /* @__PURE__ */ n(Ae, { size: "sm", variant: "canvas", value: e }),
        /* @__PURE__ */ g("span", { className: "mds-project-switcher-text", children: [
          /* @__PURE__ */ n("span", { className: "mds-project-switcher-name mds-type-body-strong", children: e }),
          t ? /* @__PURE__ */ n("span", { className: "mds-project-switcher-role", children: t }) : null
        ] }),
        a ? null : /* @__PURE__ */ n(ct, { className: "mds-project-switcher-caret" })
      ]
    }
  );
}
const wo = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret"
];
function No({
  leading: e,
  trailing: t,
  caption: a = !1,
  label: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  children: c,
  ...l
}) {
  const h = [
    "mds-context-bar",
    a ? "mds-context-bar--scrolled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "div",
    {
      ref: d,
      id: s,
      style: o,
      className: h,
      role: "banner",
      "aria-label": r,
      ...l,
      children: [
        /* @__PURE__ */ n("div", { className: "mds-context-bar-start", children: e ?? c }),
        /* @__PURE__ */ n("div", { className: "mds-context-bar-end", children: t })
      ]
    }
  );
}
const Ao = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled"
];
function Po({
  label: e,
  selected: t = !1,
  leading: a,
  onPress: r,
  className: i,
  ref: s,
  ...o
}) {
  const { isPressed: d, pressProps: c } = H({ onPress: r }), l = [
    "mds-tab",
    t ? "mds-tab--active" : "",
    d ? "mds-tab--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "button",
    {
      ref: s,
      type: "button",
      role: "tab",
      className: l,
      "aria-selected": t,
      "aria-current": t ? "page" : void 0,
      tabIndex: t ? 0 : -1,
      ...o,
      ...c,
      children: [
        a ? /* @__PURE__ */ n("span", { className: "mds-tab-icon", "aria-hidden": "true", children: a }) : null,
        /* @__PURE__ */ n("span", { className: "mds-tab-label", children: e })
      ]
    }
  );
}
function So({
  children: e,
  value: t,
  onChange: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const c = Ct.toArray(e), l = c.some(
    (u) => u && typeof u == "object" && "props" in u && u.props.selected !== void 0
  ), h = t ?? 0;
  return /* @__PURE__ */ n(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-tab-bar", r].filter(Boolean).join(" "),
      role: "tablist",
      ...d,
      children: c.map((u, f) => {
        if (u && typeof u == "object" && "props" in u) {
          const p = u.props, b = l ? p.selected === !0 : f === h;
          return {
            ...u,
            props: { ...p, selected: b, onPress: () => {
              p.onPress?.(), a?.(f);
            } }
          };
        }
        return u;
      })
    }
  );
}
const Ho = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function Bo({
  label: e,
  leading: t,
  caption: a = !1,
  trailing: r,
  className: i,
  id: s,
  style: o,
  ref: d,
  ...c
}) {
  const l = [
    "mds-page-header",
    a && t ? "mds-page-header--collapsed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g("header", { ref: d, id: s, style: o, className: l, ...c, children: [
    t,
    /* @__PURE__ */ n("h1", { className: "mds-page-header-title", children: e }),
    r ? /* @__PURE__ */ n("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const Mo = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], oi = {
  draft: m("saveState.draft"),
  sending: m("saveState.sending"),
  saved: m("saveState.saved"),
  failed: m("saveState.failed")
};
function Co({
  saveState: e,
  className: t,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const o = lt(e === "sending"), d = [
    "mds-save-state",
    `mds-save-state--${e}`,
    e === "sending" && !o ? "mds-save-state--pending-delay" : "",
    t
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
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
        e === "draft" ? /* @__PURE__ */ n(Bn, { size: 14 }) : e === "saved" ? /* @__PURE__ */ n("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ n(mt, { size: 14 }) }) : e === "failed" ? /* @__PURE__ */ n(Ee, { size: 14 }) : null,
        /* @__PURE__ */ n("span", { className: "mds-save-state-text", children: oi[e] }),
        e === "saved" ? /* @__PURE__ */ n("span", { className: "mds-visually-hidden", children: m("sr.saveSaved") }) : null,
        e === "failed" ? /* @__PURE__ */ n("span", { className: "mds-visually-hidden", children: m("sr.saveFailed") }) : null
      ]
    }
  );
}
const To = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function Zo({
  label: e,
  trailing: t,
  onDismiss: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const c = V(null), l = V(0), h = V(0), u = t ? 5e3 : 3e3;
  R(() => (l.current = u, h.current = Date.now(), c.current = window.setTimeout(() => a?.(), u), () => {
    c.current && window.clearTimeout(c.current), c.current = null;
  }), [e, u]);
  const f = () => {
    c.current && (window.clearTimeout(c.current), c.current = null, l.current -= Date.now() - h.current);
  }, p = () => {
    c.current || (h.current = Date.now(), c.current = window.setTimeout(() => a?.(), Math.max(0, l.current)));
  };
  return /* @__PURE__ */ g(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-toast", r].filter(Boolean).join(" "),
      role: "status",
      onFocus: f,
      onBlur: p,
      ...d,
      children: [
        /* @__PURE__ */ n("span", { className: "mds-toast-text", children: e }),
        t ? /* @__PURE__ */ n("span", { className: "mds-toast-action", children: t }) : null
      ]
    }
  );
}
const jo = ["default", "withAction", "focusedPaused"], di = {
  offline: Zn,
  locked: $n,
  info: In
};
function $o({
  tone: e,
  label: t,
  trailing: a,
  className: r,
  id: i,
  style: s,
  ref: o,
  ...d
}) {
  const c = di[e];
  return /* @__PURE__ */ g(
    "div",
    {
      ref: o,
      id: i,
      style: s,
      className: ["mds-inline-banner", `mds-inline-banner--${e}`, r].filter(Boolean).join(" "),
      role: "status",
      ...d,
      children: [
        /* @__PURE__ */ n(c, {}),
        /* @__PURE__ */ n("span", { className: "mds-inline-banner-text", children: t }),
        a ? /* @__PURE__ */ n("span", { className: "mds-inline-banner-action", children: a }) : null
      ]
    }
  );
}
const Vo = ["offline", "locked", "info", "withAction"];
export {
  ze as ActionBar,
  Ns as ActionBarStates,
  hs as AmountField,
  ps as AmountFieldStates,
  fs as AmountKeypad,
  gs as AmountKeypadStates,
  gi as AmountVisibilityProvider,
  ja as AmountVisibilityToggle,
  rs as AmountVisibilityToggleStates,
  sn as AmountsHiddenIcon,
  an as AmountsShownIcon,
  Ii as AppointmentIcon,
  bo as AskButton,
  ko as AskButtonStates,
  Ut as AskSymbolIcon,
  dn as BackIcon,
  ra as BackspaceIcon,
  se as Button,
  ws as ButtonStates,
  ht as CalendarIcon,
  ua as CameraIcon,
  Ui as ChartIcon,
  is as Checkbox,
  ss as CheckboxStates,
  pe as ClearIcon,
  ca as ClockIcon,
  un as CloseIcon,
  Nt as ConfirmSheet,
  zs as ConfirmSheetStates,
  No as ContextBar,
  Ao as ContextBarStates,
  Yn as DangerIcon,
  Hs as DatePicker,
  Bs as DatePickerStates,
  Ms as DateQuickChips,
  Cs as DateQuickChipsStates,
  Zi as DebtIcon,
  Hi as DeltaDownIcon,
  Si as DeltaUpIcon,
  Bn as DraftIcon,
  js as DurationPicker,
  $s as DurationPickerStates,
  Pr as EmptyState,
  Vs as EmptyStateStates,
  En as EntityApprovedIcon,
  Ae as EntityMark,
  Is as EntityMarkStates,
  Rn as EntityPendingIcon,
  ct as ExpandIcon,
  kn as FieldErrorIcon,
  Ki as FileIcon,
  Js as FilterChips,
  eo as FilterChipsStates,
  Le as ForwardIcon,
  Mi as FundBankIcon,
  Bi as FundCashIcon,
  Os as FundPicker,
  Rs as FundPickerStates,
  Ci as FundWalletIcon,
  co as HeroSurface,
  mo as HeroSurfaceStates,
  W as IconButton,
  vs as IconButtonStates,
  In as InfoIcon,
  $o as InlineBanner,
  Vo as InlineBannerStates,
  $i as JobFailedIcon,
  Et as LONG_PRESS_MS,
  ki as LayersProvider,
  Xi as LinkIcon,
  $n as LockedIcon,
  _i as MapPinIcon,
  si as Metric,
  fo as MetricSmall,
  go as MetricSmallStates,
  po as MetricStates,
  pa as MicIcon,
  oa as MinusIcon,
  Oe as Money,
  as as MoneyStates,
  Wa as MonthGrid,
  ys as MonthGridStates,
  vt as MonthSheet,
  Dn as MoreIcon,
  Oi as MovementInIcon,
  Ri as MovementOutIcon,
  bs as MovementTypeControl,
  ks as MovementTypeControlStates,
  Ai as NavDeliveryIcon,
  wi as NavFinanceIcon,
  Pi as NavMarketIcon,
  Ni as NavOrdersIcon,
  yi as NavTodayIcon,
  Ji as NoteIcon,
  xo as NotificationsButton,
  vo as NotificationsButtonStates,
  tn as NotificationsIcon,
  uo as ObjectCard,
  ho as ObjectCardStates,
  wt as ObjectRow,
  Fs as ObjectRowStates,
  Zn as OfflineIcon,
  Vi as OrderIcon,
  Bo as PageHeader,
  Mo as PageHeaderStates,
  Ls as PartyPicker,
  Es as PartyPickerStates,
  ts as PauseIcon,
  ar as PeriodSwitcher,
  Ss as PeriodSwitcherStates,
  zi as PhoneIcon,
  _s as PhotoUploader,
  qs as PhotoUploaderStates,
  ut as PlusIcon,
  Fi as PriceTierIcon,
  yo as ProjectSwitcher,
  wo as ProjectSwitcherStates,
  za as QuantityStepper,
  xs as QuantityStepperStates,
  ji as QuoteIcon,
  ns as RTL_FLIP_ICONS,
  os as Radio,
  ds as RadioStates,
  Li as ReportIcon,
  Cn as RetryIcon,
  Di as ReviewIcon,
  Co as SaveState,
  To as SaveStateStates,
  $a as SearchField,
  ms as SearchFieldStates,
  fn as SearchIcon,
  io as Section,
  so as SectionStates,
  kt as SegmentedControl,
  As as SegmentedControlStates,
  oe as SelectedIcon,
  qi as SendIcon,
  ne as Sheet,
  Ps as SheetStates,
  Te as Skeleton,
  Ds as SkeletonStates,
  Ws as SlideToConfirm,
  Qs as SlideToConfirmStates,
  es as SlidersIcon,
  Er as StatusBadge,
  Ys as StatusBadgeStates,
  ga as StopIcon,
  to as Surface,
  no as SurfaceStates,
  So as TabBar,
  Ho as TabBarStates,
  Po as TabBarTab,
  Gi as TableIcon,
  Ia as TextArea,
  us as TextAreaStates,
  Ks as TextField,
  Xs as TextFieldStates,
  oo as Tile,
  lo as TileStates,
  Ts as TimePicker,
  Zs as TimePickerStates,
  Zo as Toast,
  jo as ToastStates,
  ls as Toggle,
  cs as ToggleStates,
  mt as ToneDoneIcon,
  Sn as ToneInfoIcon,
  Ee as ToneProblemIcon,
  Nn as ToneWaitingIcon,
  Ti as TransferIcon,
  Ei as TrashIcon,
  Gs as VoiceInput,
  Us as VoiceInputStates,
  ao as Well,
  ro as WellStates,
  Yi as WhatsappIcon,
  Wi as ZoomInIcon,
  Qi as ZoomOutIcon,
  Tt as ar,
  Ga as currentPeriod,
  U as dateKey,
  Re as daysInMonth,
  O as epochDays,
  E as formatDateParts,
  Ve as formatDuration,
  be as formatMoney,
  gt as formatPeriod,
  fi as formatTime12,
  yt as formatTimeValue,
  ie as fromEpochDays,
  z as getMoneyTexts,
  he as getToken,
  Ua as isSamePeriod,
  qa as monthEndOf,
  ft as monthStartOf,
  La as normalizeAmount,
  Ne as normalizePeriod,
  pi as overriddenText,
  ui as overrideTexts,
  X as parseDateParts,
  ke as periodEnd,
  st as pluralAr,
  it as pluralNouns,
  hi as resetTextOverrides,
  fe as startOfToday,
  We as stepPeriod,
  m as t,
  ee as tokens,
  te as useAmountVisibility,
  bi as useCountUp,
  vi as useOpenSheetCount,
  lt as usePendingDelay,
  H as usePress,
  xi as useSheetLayer,
  zt as useVisualViewport,
  pt as weekStartOf
};
